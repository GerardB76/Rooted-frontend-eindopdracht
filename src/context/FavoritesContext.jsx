import {createContext, useContext, useEffect, useRef, useState} from 'react';
import {AuthContext} from './AuthContext.jsx';
import {getFavorites, setBookFavorite} from '../data/favorites.js';

export const FavoritesContext = createContext(null);

export function FavoritesProvider({children}) {
    const {session} = useContext(AuthContext);
    const [favorites, setFavorites] = useState(null);
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState('');
    const [reload, setReload] = useState(0);
    const request = useRef(null);

    useEffect(() => {
        setFavorites(null);
        setMessage('');
        setBusy(false);
        if (!session) return;

        const controller = new AbortController();
        request.current = controller;
        setBusy(true);
        getFavorites(session, controller.signal)
            .then((items) => {
                if (!controller.signal.aborted) setFavorites(items);
            })
            .catch(() => {
                if (!controller.signal.aborted) setMessage('Favorieten laden is niet gelukt.');
            })
            .finally(() => {
                if (!controller.signal.aborted) setBusy(false);
            });

        return () => request.current?.abort();
    }, [session, reload]);

    async function toggleFavorite(book) {
        if (!session || !favorites || busy) return;
        const save = !favorites.some((item) => item.bookId === book.noviId);
        const controller = new AbortController();
        request.current = controller;
        setBusy(true);
        setMessage(save ? 'Bezig met bewaren…' : 'Bezig met verwijderen…');
        try {
            const updated = await setBookFavorite(session, book.noviId, save, controller.signal);
            if (controller.signal.aborted) return;
            setFavorites(updated);
            setMessage(save ? `${book.title} is bewaard.` : `${book.title} is verwijderd uit je favorieten.`);
        } catch {
            if (controller.signal.aborted) return;
            setFavorites(null);
            setMessage('De wijziging is niet bevestigd. Laad de lijst opnieuw om je favorieten te controleren.');
        } finally {
            if (!controller.signal.aborted) setBusy(false);
        }
    }

    const value = {favorites, busy, message, toggleFavorite, retry: () => setReload(reload + 1)};
    return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
