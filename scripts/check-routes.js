import {readFileSync} from 'node:fs';
import axios from 'axios';
import {loadEnv} from 'vite';

const projectId = loadEnv('development', process.cwd(), 'NOVI_').NOVI_PROJECT_ID?.trim();
if (!projectId) {
    console.error('Vul NOVI_PROJECT_ID in .env.local in.');
    process.exit(1);
}

const {data, users} = JSON.parse(readFileSync('api/rooted-startconfig.json', 'utf8'));
const api = axios.create({
    baseURL: 'https://novi-backend-api-wgsgz.ondigitalocean.app/api/',
    headers: {'novi-education-project-id': projectId},
    timeout: 10000,
    maxRedirects: 0,
});

// Geef alleen de uitkomst weer. Een Axios-fout kan de inloggegevens bevatten.
async function check(path, validate) {
    try {
        const valid = await validate();
        console.log(path, valid ? 'OK' : 'Onverwacht antwoord');
        if (!valid) process.exitCode = 1;
    } catch (error) {
        console.error(path, error.response?.status ?? error.code ?? 'Controle mislukt');
        process.exitCode = 1;
        if (!error.response) process.exit(1);
    }
}

for (const name of ['blogs', 'books']) {
    for (const item of data[name]) {
        const path = name + '/' + item.id;
        await check(path, async () => {
            const response = await api.get(path);
            const record = response.data;
            return record?.id === item.id && record.title === item.title &&
                (name === 'blogs' ? record.slug === item.slug && record.content === item.content
                    : record.price === item.price && record.publicationYear === item.publicationYear);
        });
    }
}

await check('Documenten zonder inlog geweigerd', async () => {
    const response = await api.get('documents', {validateStatus: () => true});
    return response.status === 401 || response.status === 403;
});

await check('Documentinformatie met Lezer 1', async () => {
    const {email, password} = users.find((user) => user.email === 'lezer1@rooted.example');
    const login = await api.post('login', {email, password});
    if (!login.data?.token) return false;
    const response = await api.get('documents', {
        headers: {Authorization: `Bearer ${login.data.token}`},
    });
    return Array.isArray(response.data) && response.data.some((item) =>
        item.id === 1 && item.type === 'pdf' && item.title === data.documents[0].title);
});
