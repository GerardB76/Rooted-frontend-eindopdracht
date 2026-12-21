import {readFileSync} from 'node:fs';
import axios from 'axios';
import {loadEnv} from 'vite';

// Alleen voor de twee fictieve lezers en hun bekende startfavorieten.
async function checkFavorites(projectId) {
    if (!projectId) throw new Error('Vul NOVI_PROJECT_ID in .env.local in.');
    const {users, data} = JSON.parse(readFileSync('api/rooted-startconfig.json', 'utf8'));
    const api = axios.create({
        baseURL: 'https://novi-backend-api-wgsgz.ondigitalocean.app/api/',
        headers: {'novi-education-project-id': projectId},
        timeout: 10000,
        maxRedirects: 0,
    });

    const results = [];
    for (const number of [1, 2]) {
        const reader = users.find(user => user.email === `lezer${number}@rooted.example`);
        const expected = data.favorites.find(item => item.userId === reader?.id);
        if (!reader || !expected) throw new Error('Controleer de twee lezers en hun startfavorieten.');
        const login = await api.post('login', {email: reader.email, password: reader.password});
        const {token, user} = login.data;
        if (!token || user?.email !== reader.email || user.roles?.length !== 1 || user.roles[0] !== 'user') {
            throw new Error('Onverwacht inlogantwoord.');
        }

        for (const path of ['users/favorites', `users/${reader.id}/favorites`, 'favorites']) {
            const response = await api.get(path, {
                headers: {Authorization: `Bearer ${token}`},
                validateStatus: () => true,
            });
            const items = response.data;
            const invalidId = response.status === 400 && items?.error === 'Invalid user ID format.';
            const list = response.status === 200 && Array.isArray(items);
            const ownBook = list && items.some(item => item.userId === reader.id && item.bookId === expected.bookId);
            const otherOwner = list && items.some(item => item.userId !== reader.id);
            const denied = response.status === 403 && path === 'favorites';
            const ok = denied || (ownBook && !otherOwner);
            results.push({
                reader: number, path, status: response.status, ok,
                count: list ? items.length : null,
                ownBook, otherOwner, invalidId,
            });
        }
    }
    return results;
}

try {
    const projectId = loadEnv('development', process.cwd(), 'NOVI_').NOVI_PROJECT_ID?.trim();
    const results = await checkFavorites(projectId);
    for (const result of results) {
        const {reader, path, status, ok, count, ownBook, otherOwner} = result;
        console.log(`Lezer ${reader} GET /api/${path} (${status}) — ${ok ? 'OK' : 'controleren'}`);
        if (result.invalidId) console.log('  NOVI meldt: Invalid user ID format.');
        if (count !== null) {
            console.log(`  Aantal: ${count}. Eigen startboek: ${ownBook ? 'ja' : 'nee'}. Andere eigenaar: ${otherOwner ? 'ja' : 'nee'}.`);
        }
        if (!ok) process.exitCode = 1;
    }
} catch (error) {
    // Toon geen Axios-verzoek, want daarin staan de inloggegevens.
    console.error('Controle afgebroken:', axios.isAxiosError(error) ? error.response?.status ?? error.code : error.message);
    process.exitCode = 1;
}
