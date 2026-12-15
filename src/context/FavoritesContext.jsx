import {createContext, useContext, useEffect, useRef, useState} from 'react';
import {AuthContext} from './AuthContext.jsx';
import {getFavorites, addFavorite, removeFavorite} from '../data/favorites.js';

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
        const existing = favorites.find((item) => item.bookId === book.noviId);
        const controller = new AbortController();
        request.current = controller;
        setBusy(true);
        setMessage(existing ? 'Bezig met verwijderen…' : 'Bezig met bewaren…');
        try {
            if (existing) {
                await removeFavorite(session, existing.id, controller.signal);
                if (controller.signal.aborted) return;
                setFavorites(favorites.filter((item) => item.id !== existing.id));
                setMessage(`${book.title} is verwijderd uit je favorieten.`);
            } else {
                const item = await addFavorite(session, book.noviId, controller.signal);
                if (controller.signal.aborted) return;
                setFavorites([...favorites, item]);
                setMessage(`${book.title} is bewaard.`);
            }
        } catch {
            if (controller.signal.aborted) return;
            setMessage(existing ? 'Verwijderen is niet gelukt. Probeer het opnieuw.'
                : 'Bewaren is niet gelukt. Probeer het opnieuw.');
        } finally {
            if (!controller.signal.aborted) setBusy(false);
        }
    }

    const value = {favorites, busy, message, toggleFavorite, retry: () => setReload(reload + 1)};
    return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
