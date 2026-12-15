import {readFileSync} from 'node:fs';
import axios from 'axios';
import {loadEnv} from 'vite';
import quotes from '../src/components/quote-carousel/quotes.js';

const projectId = loadEnv('development', process.cwd(), 'NOVI_').NOVI_PROJECT_ID?.trim();
if (!projectId) {
    console.error('Vul eerst NOVI_PROJECT_ID in .env.local in.');
    process.exit(1);
}

const local = JSON.parse(readFileSync('api/rooted-startconfig.json', 'utf8')).data;
const fields = {
    books: ['title', 'author', 'description', 'price', 'publicationYear', 'isExample'],
    workshops: ['title', 'description', 'isExample'],
    quotes: ['text', 'author', 'source', 'translated', 'isExample'],
    blogs: ['slug', 'title', 'summary', 'content', 'theme', 'publishedAt', 'isFeatured', 'isExample'],
};

// Alleen de openbare collecties lezen. Toon nooit de aanvraagheaders of de volledige fout.
for (const [name, keys] of Object.entries(fields)) {
    try {
        const {status, data} = await axios.get(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/${name}`,
            {headers: {'novi-education-project-id': projectId}, timeout: 10000, maxRedirects: 0}
        );
        if (!Array.isArray(data)) throw new Error('Geen lijst');

        const expected = local[name];
        const examples = data.filter((item) => item?.isExample === true).length;
        console.log(`\n${name} (HTTP ${status}) — ${data.length} ontvangen, ${examples} als voorbeeld gemarkeerd.`);
        let matches = 0;
        for (const item of expected) {
            const records = data.filter((row) => row?.id === item.id);
            if (records.length !== 1) {
                console.log(`  Nummer ${item.id} komt ${records.length} keer voor.`);
                continue;
            }
            const changes = keys.filter((key) => {
                if (key === 'publishedAt') return Date.parse(records[0][key]) !== Date.parse(item[key]);
                return records[0][key] !== item[key];
            });
            if (changes.length) console.log(`  Nummer ${item.id} wijkt af bij ${changes.join(', ')}.`);
            else matches++;
        }
        console.log(`  Gelijk aan het lokale startbestand: ${matches} van ${expected.length}.`);
        const extra = data.filter((row) => !expected.some((item) => item.id === row?.id));
        if (extra.length) console.log('  Alleen online aanwezig, nummers:', extra.map((row) => row?.id).join(', '));
        if (name === 'quotes') {
            const selected = quotes.filter((q) => data.some((row) => row?.text === q.text && row.author === q.author));
            console.log(`  Gekozen citaten van de homepage: ${selected.length} van ${quotes.length}.`);
        }
        if (name === 'blogs') console.log('  Titels:', data.map((row) => row?.title).join(' | '));
    } catch (error) {
        console.error(`${name} niet gecontroleerd (${error.response?.status ?? error.code ?? 'geen lijst'}).`);
        process.exitCode = 1;
    }
}
