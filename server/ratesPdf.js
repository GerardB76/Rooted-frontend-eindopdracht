import {readFile} from 'node:fs/promises';
import axios from 'axios';

// Alleen de ontwikkelserver mag het lokale bestand lezen.
export function ratesPdf(novi) {
    return async function handleRates(request, response, next) {
        if (request.url !== '/api/tarieven.pdf') return next();
        response.setHeader('Cache-Control', 'private, no-store');

        if (request.method !== 'GET') {
            response.setHeader('Allow', 'GET');
            response.writeHead(405).end();
            return;
        }

        const authorization = request.headers.authorization;
        if (!authorization?.startsWith('Bearer ') || !novi) {
            response.writeHead(401).end();
            return;
        }

        try {
            // NOVI controleert het inlogbewijs en de leesrechten bij iedere aanvraag.
            const {data} = await axios.get(novi.target + '/api/documents', {
                headers: {...novi.headers, Authorization: authorization},
                timeout: 10000,
                maxRedirects: 0,
            });
            const allowed = Array.isArray(data) && data.some((item) =>
                item?.id === 1 && item.type === 'pdf' && item.onlyForCustomers === true);
            if (!allowed) {
                response.writeHead(404).end();
                return;
            }
        } catch (error) {
            const status = error.response?.status;
            response.writeHead(status === 401 || status === 403 ? status : 502).end();
            return;
        }

        try {
            const pdf = await readFile('private/rooted-tarieven.pdf');
            response.writeHead(200, {
                'Content-Type': 'application/pdf',
                'Content-Disposition': 'inline; filename="rooted-tarieven.pdf"',
                'X-Content-Type-Options': 'nosniff',
            }).end(pdf);
        } catch {
            response.writeHead(404).end();
        }
    };
}
