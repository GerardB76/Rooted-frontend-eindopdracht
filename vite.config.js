import {defineConfig, loadEnv} from 'vite';
import react from '@vitejs/plugin-react';
import {ratesPdf} from './server/ratesPdf.js';

export default defineConfig(({command, mode, isPreview}) => {
    const projectId = loadEnv(mode, process.cwd(), 'NOVI_').NOVI_PROJECT_ID?.trim();
    const noviEnabled = Boolean(projectId) && command === 'serve' && !isPreview;
    const noviProxy = {
        target: 'https://novi-backend-api-wgsgz.ondigitalocean.app',
        changeOrigin: true,
        headers: {'novi-education-project-id': projectId},
    };

    return {
        plugins: [
            react(),
            {
                name: 'rooted-tarieven',
                configureServer(server) {
                    server.middlewares.use(ratesPdf(noviEnabled ? noviProxy : null));
                },
            },
        ],
        define: {__NOVI_ENABLED__: noviEnabled},
        server: {
            // De eigen lijst vervangt de standaardlijst van Vite. Behoud die regels ook.
            fs: {
                deny: ['.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml',
                    '**/.git/**', '**/private/**'],
            },
            proxy: noviEnabled ? {
                '^/novi/api/users/[1-9][0-9]*/favorites$': {
                    ...noviProxy,
                    rewrite: (path) => path.replace(/^\/novi/, ''),
                    bypass(request) {
                        if (request.method !== 'GET' || !request.headers.authorization) return false;
                    },
                },
                '^/novi/api/favorites(/[1-9][0-9]*)?$': {
                    ...noviProxy,
                    rewrite: (path) => path.replace(/^\/novi/, ''),
                    bypass(request) {
                        const method = request.url === '/novi/api/favorites' ? 'POST' : 'DELETE';
                        if (request.method !== method || !request.headers.authorization) return false;
                    },
                },
                '^/novi/api/((books|blogs)(/[1-9][0-9]*)?|workshops|quotes|documents)$': {
                    ...noviProxy,
                    rewrite: (path) => path.replace(/^\/novi/, ''),
                    bypass(request) {
                        if (request.method !== 'GET') return false;
                        if (request.url === '/novi/api/documents' && !request.headers.authorization) return false;
                    },
                },
                '^/novi/api/(login|users)$': {
                    ...noviProxy,
                    rewrite: (path) => path.replace(/^\/novi/, ''),
                    bypass(request) {
                        if (request.method !== 'POST') return false;
                    },
                },
            } : {},
        },
    };
});
