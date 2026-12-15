import test from 'node:test';
import assert from 'node:assert/strict';
import {addFavorite, getFavorites, removeFavorite} from '../src/data/favorites.js';

test('De oefenlijst blijft per account gescheiden en bevat geen dubbele boeken', async () => {
    const first = {email: 'first@example.com'};
    const second = {email: 'second@example.com'};
    const saved = await addFavorite(first, 3);

    await assert.rejects(addFavorite(first, 3), /al bewaard/);
    assert.deepEqual(await getFavorites(second), []);
    await assert.rejects(removeFavorite(second, saved.id), /niet gevonden/);
    assert.deepEqual(await getFavorites(first), [saved]);

    await removeFavorite(first, saved.id);
    assert.deepEqual(await getFavorites(first), []);
});

test('Een afgebroken oefenverzoek bewaart niets', async () => {
    const session = {email: 'cancel@example.com'};
    const controller = new AbortController();
    const pending = addFavorite(session, 1, controller.signal);
    controller.abort();
    await assert.rejects(pending, {code: 'ERR_CANCELED'});
    assert.deepEqual(await getFavorites(session), []);
});
