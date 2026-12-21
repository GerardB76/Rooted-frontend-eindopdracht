import axios from 'axios';

function requestConfig(session, signal) {
    return {
        headers: {Authorization: `Bearer ${session.token}`},
        signal,
        timeout: 10000,
    };
}

export async function getFavorites(session, signal) {
    const {userId} = session;
    if (!session.token || !Number.isSafeInteger(userId) || userId < 1) {
        throw new Error('De inloggegevens ontbreken.');
    }

    const {data} = await axios.get(`/novi/api/users/${userId}/favorites`, requestConfig(session, signal));
    if (!Array.isArray(data) || !data.every(item => item?.userId === userId
        && Number.isSafeInteger(item.id) && item.id > 0
        && Number.isSafeInteger(item.bookId) && item.bookId > 0)) {
        throw new Error('Onverwachte favorietenlijst.');
    }
    return data;
}

export async function setBookFavorite(session, bookId, save, signal) {
    // Een ander tabblad kan de lijst intussen hebben veranderd.
    const current = await getFavorites(session, signal);
    const favorite = current.find(item => item.bookId === bookId);
    if (Boolean(favorite) === save) return current;

    const config = requestConfig(session, signal);
    if (save) {
        await axios.post('/novi/api/favorites', {userId: session.userId, bookId}, config);
    } else {
        // De favoriet heeft een eigen nummer, los van het boeknummer.
        await axios.delete(`/novi/api/favorites/${favorite.id}`, config);
    }

    const updated = await getFavorites(session, signal);
    if (updated.some(item => item.bookId === bookId) !== save) {
        throw new Error('De wijziging is niet bevestigd.');
    }
    return updated;
}
