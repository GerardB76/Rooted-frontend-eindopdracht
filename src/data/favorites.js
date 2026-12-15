import axios from 'axios';
import exerciseAdapter from './exerciseAdapter.js';

// Alleen oefenantwoorden. De echte eigenaarstoegang bij NOVI is nog niet bevestigd.
const favoritesApi = axios.create({adapter: exerciseAdapter});
const url = '/novi/api/favorites';

export async function getFavorites(session, signal) {
    const {data} = await favoritesApi.get(url, {exerciseEmail: session.email, signal});
    return data;
}

export async function addFavorite(session, bookId, signal) {
    const {data} = await favoritesApi.post(url, {bookId}, {exerciseEmail: session.email, signal});
    return data;
}

export async function removeFavorite(session, id, signal) {
    await favoritesApi.delete(`${url}/${id}`, {exerciseEmail: session.email, signal});
}
