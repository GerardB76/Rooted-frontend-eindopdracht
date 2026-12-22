import test from 'node:test';
import assert from 'node:assert/strict';
import axios from 'axios';
import {getFavorites, setBookFavorite} from '../src/data/favorites.js';
import loginWithNovi from '../src/pages/account/loginWithNovi.js';

// De antwoorden in dit bestand zijn fictief. De tests veranderen niets bij NOVI.
globalThis.__NOVI_ENABLED__ = true;
const session = {userId: 7, token: 'oefenbewijs'};
const favorite = {id: 42, userId: 7, bookId: 3};

test('De inlog levert het gebruikersnummer uit het NOVI-inlogbewijs op', async (t) => {
    const email = 'test@rooted.example';
    const payload = Buffer.from(JSON.stringify({userId: 7, email})).toString('base64url');
    const token = 'voorbeeld.' + payload + '.voorbeeld';
    t.mock.method(axios, 'post', async () => ({data: {token, user: {email}}}));
    const login = await loginWithNovi({email, password: 'oefening'});
    assert.equal(login.session.userId, 7);
});

test('Bewaren koppelt lezer en boek en haalt het favorietnummer opnieuw op', async (t) => {
    const get = t.mock.method(axios, 'get', async () => ({data: [favorite]}));
    get.mock.mockImplementationOnce(async () => ({data: []}));
    const post = t.mock.method(axios, 'post', async () => ({}));
    const updated = await setBookFavorite(session, 3, true);
    assert.deepEqual(updated, [favorite]);
    assert.equal(get.mock.callCount(), 2);
    const [url, account, config] = post.mock.calls[0].arguments;
    assert.equal(url, '/novi/api/favorites');
    assert.deepEqual(account, {userId: 7, bookId: 3});
    assert.equal(config.headers.Authorization, 'Bearer oefenbewijs');
    assert.equal(get.mock.calls[0].arguments[0], '/novi/api/users/7/favorites');
});

test('Verwijderen gebruikt het nummer van de eigen favoriet en levert een lege lijst op', async (t) => {
    const get = t.mock.method(axios, 'get', async () => ({data: []}));
    get.mock.mockImplementationOnce(async () => ({data: [favorite]}));
    const remove = t.mock.method(axios, 'delete', async () => ({}));
    assert.deepEqual(await setBookFavorite(session, 3, false), []);
    assert.equal(remove.mock.calls[0].arguments[0], '/novi/api/favorites/42');
});

test('Geen dubbele opslag of onnodige verwijdering bij een verouderde lijst', async (t) => {
    t.mock.method(axios, 'get', async () => ({data: [favorite]}));
    const post = t.mock.method(axios, 'post', async () => ({}));
    const remove = t.mock.method(axios, 'delete', async () => ({}));
    await setBookFavorite(session, 3, true);
    await setBookFavorite(session, 1, false);
    assert.equal(post.mock.callCount(), 0);
    assert.equal(remove.mock.callCount(), 0);
});

test('Een afwijkende eigenaar of ongeldig favorietnummer blokkeert de wijziging', async (t) => {
    const get = t.mock.method(axios, 'get', async () => ({data: [{...favorite, userId: 8}]}));
    const remove = t.mock.method(axios, 'delete', async () => ({}));
    await assert.rejects(setBookFavorite(session, 3, false), /Onverwachte favorietenlijst/);
    get.mock.mockImplementation(async () => ({data: [{...favorite, id: null}]}));
    await assert.rejects(setBookFavorite(session, 3, false), /Onverwachte favorietenlijst/);
    assert.equal(remove.mock.callCount(), 0);
});

test('Geen succesmelding als het bewaarde boek ontbreekt in het antwoord', async (t) => {
    t.mock.method(axios, 'get', async () => ({data: []}));
    t.mock.method(axios, 'post', async () => ({}));
    await assert.rejects(setBookFavorite(session, 3, true), /niet bevestigd/);
});

test('Een afgebroken aanvraag stopt voor het bewaren', async (t) => {
    const post = t.mock.method(axios, 'post', async () => ({}));
    const controller = new AbortController();
    controller.abort();
    await assert.rejects(setBookFavorite(session, 3, true, controller.signal), {code: 'ERR_CANCELED'});
    assert.equal(post.mock.callCount(), 0);
    await assert.rejects(getFavorites({token: 'oefening'}), /inloggegevens/);
});
