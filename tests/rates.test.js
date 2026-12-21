import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {isFileServingAllowed, resolveConfig} from 'vite';
import axios from 'axios';
import {ratesPdf} from '../server/ratesPdf.js';

const novi = {target: 'https://novi.example', headers: {'novi-education-project-id': 'test'}};
const file = 'private/rooted-tarieven.pdf';

// Speel een aanvraag na zonder een server te starten of NOVI aan te roepen.
async function requestPdf(authorization, method = 'GET') {
    const request = {url: '/api/tarieven.pdf', headers: {authorization}, method};
    const response = {
        headers: {},
        setHeader(key, value) { this.headers[key] = value; },
        writeHead(status, headers) {
            this.status = status;
            Object.assign(this.headers, headers);
            return this;
        },
        end(body) { this.body = body; },
    };
    await ratesPdf(novi)(request, response);
    return response;
}

test('Vite blokkeert de directe bestandslink en behoudt de bescherming van .env.local', async () => {
    const config = await resolveConfig({}, 'serve');
    assert.equal(isFileServingAllowed(config, config.root + '/' + file), false);
    assert.equal(isFileServingAllowed(config, config.root + '/.env.local'), false);
    assert.equal(isFileServingAllowed(config, config.root + '/src/App.jsx'), true);
});

test('Zonder inlogbewijs of bij POST wordt NOVI niet benaderd', async (t) => {
    const get = t.mock.method(axios, 'get', async () => ({}));
    assert.equal((await requestPdf()).status, 401);
    assert.equal((await requestPdf('Bearer test', 'POST')).status, 405);
    assert.equal(get.mock.callCount(), 0);
});

test('Geen bestand bij weigering of uitval van NOVI', async (t) => {
    for (const status of [401, 403, 500]) {
        const get = t.mock.method(axios, 'get', async () => { throw {response: {status}}; });
        const response = await requestPdf('Bearer test');
        assert.equal(response.status, status === 500 ? 502 : status);
        assert.equal(response.body, undefined);
        get.mock.restore();
    }
});

test('Een ander document geeft geen toegang tot de tarieven', async (t) => {
    t.mock.method(axios, 'get', async () => ({data: [{id: 2, type: 'pdf', onlyForCustomers: true}]}));
    assert.equal((await requestPdf('Bearer test')).status, 404);
});

test('Na toestemming van NOVI levert de route alleen de lokale tarieven-pdf', async (t) => {
    const {data} = JSON.parse(readFileSync('api/rooted-startconfig.json', 'utf8'));
    const get = t.mock.method(axios, 'get', async () => ({data: data.documents}));
    const response = await requestPdf('Bearer test');
    const [url, options] = get.mock.calls[0].arguments;
    assert.equal(url, novi.target + '/api/documents');
    assert.deepEqual(options.headers, {...novi.headers, Authorization: 'Bearer test'});
    assert.equal(response.headers['Cache-Control'], 'private, no-store');
    if (!existsSync(file)) {
        assert.equal(response.status, 404);
        assert.equal(response.body, undefined);
        return;
    }
    assert.equal(response.status, 200);
    assert.equal(response.headers['Content-Type'], 'application/pdf');
    assert.equal(response.body.subarray(0, 5).toString(), '%PDF-');
    assert.deepEqual(response.body, readFileSync(file));
});
