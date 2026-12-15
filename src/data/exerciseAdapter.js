// Een adapter beantwoordt hier de Axios-verzoeken zonder netwerk of permanente opslag.
const lists = new Map();
let nextId = 1;

export default async function exerciseAdapter(config) {
    const {method, exerciseEmail, signal} = config;
    // Korte wachttijd om het laden en annuleren te kunnen oefenen.
    await new Promise((resolve) => setTimeout(resolve, 350));
    signal?.throwIfAborted();
    if (!exerciseEmail) throw new Error('Oefenaccount ontbreekt.');

    const items = lists.get(exerciseEmail) ?? [];
    if (method === 'get') {
        return {status: 200, data: items};
    }

    if (method === 'post') {
        const {bookId} = JSON.parse(config.data);
        if (items.some((item) => item.bookId === bookId)) {
            throw new Error('Dit boek is al bewaard.');
        }
        const item = {id: nextId++, bookId};
        lists.set(exerciseEmail, [...items, item]);
        return {status: 201, data: item};
    }

    if (method === 'delete') {
        const id = Number(config.url.split('/').pop());
        if (!items.some((item) => item.id === id)) throw new Error('Favoriet niet gevonden.');
        lists.set(exerciseEmail, items.filter((item) => item.id !== id));
        return {status: 204, data: null};
    }

    throw new Error('Onbekend oefenverzoek.');
}
