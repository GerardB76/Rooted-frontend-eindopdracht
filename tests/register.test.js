import test from 'node:test';
import assert from 'node:assert/strict';
import axios from 'axios';
import registerWithNovi from '../src/pages/account/registerWithNovi.js';

// Vite vult deze instelling normaal in. De tests vervangen axios.post door oefenantwoorden.
globalThis.__NOVI_ENABLED__ = true;
const email = 'test@rooted.example';
const password = 'fictief';

test('Alleen e-mail, wachtwoord en de vaste lezersrol gaan naar NOVI', async (t) => {
    const post = t.mock.method(axios, 'post', async () => ({status: 201, data: {email}}));
    const result = await registerWithNovi({
        email: '  ' + email, password, passwordConfirmation: password, roles: ['andere-rol'],
    });

    assert.equal(result.ok, true);
    assert.equal(post.mock.callCount(), 1);
    const [url, account] = post.mock.calls[0].arguments;
    assert.equal(url, '/novi/api/users');
    assert.deepEqual(account, {email, password, roles: ['user']});
});

test('Een onverwacht antwoord geldt niet als een bevestigde registratie', async (t) => {
    t.mock.method(axios, 'post', async () => ({status: 201, data: {email: 'ander@rooted.example'}}));
    const result = await registerWithNovi({email, password});
    assert.equal(result.ok, false);
    assert.match(result.message, /niet bevestigen/);
});

test('Afgewezen invoer, geweigerde toegang en verbindingsproblemen geven uitleg', async (t) => {
    for (const [status, uitleg] of [[400, /bestaat/], [403, /geweigerd/], [undefined, /niet bevestigen/]]) {
        const post = t.mock.method(axios, 'post', async () => {
            if (!status) throw new Error('Geen verbinding');
            throw new axios.AxiosError('Geweigerd', undefined, undefined, undefined, {status});
        });
        const result = await registerWithNovi({email, password});
        assert.equal(result.ok, false);
        assert.match(result.message, uitleg);
        post.mock.restore();
    }
});
