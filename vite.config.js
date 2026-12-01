import {defineConfig, loadEnv} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({command, mode, isPreview}) => {
    const projectId = loadEnv(mode, process.cwd(), 'NOVI_').NOVI_PROJECT_ID?.trim();
    const noviEnabled = Boolean(projectId) && command === 'serve' && !isPreview;
    const noviProxy = {
        target: 'https://novi-backend-api-wgsgz.ondigitalocean.app',
        changeOrigin: true,
        headers: {'novi-education-project-id': projectId},
    };

    return {
        plugins: [react()],
        define: {__NOVI_ENABLED__: noviEnabled},
        server: {
            proxy: noviEnabled ? {
                '^/novi/api/books$': {
                    ...noviProxy,
                    rewrite: () => '/api/books',
                    bypass(request) {
                        if (request.method !== 'GET') return false;
                    },
                },
                '^/novi/api/login$': {
                    ...noviProxy,
                    rewrite: () => '/api/login',
                    bypass(request) {
                        if (request.method !== 'POST') return false;
                    },
                },
            } : {},
        },
    };
});
