import {useContext} from 'react';
import {AuthContext} from '../context/AuthContext.jsx';
import {FavoritesContext} from '../context/FavoritesContext.jsx';
import Button from './button/Button.jsx';

function FavoriteStatus({account = false}) {
    const {session} = useContext(AuthContext);
    const {favorites, busy, message, retry} = useContext(FavoritesContext);

    if (!session) return <p>Log in via het hartje om boeken te bewaren.</p>;

    return (
        <div role="status">
            <p>Oefenomgeving · Andere lezers kunnen je favorieten via de NOVI API zien.</p>
            {message && <p>{message}</p>}
            {!message && !favorites && <p>Favorieten laden…</p>}
            {!message && favorites && !account && <p>Klik op een hartje om een boek te bewaren of te verwijderen.</p>}
            {!favorites && !busy && message && <Button onClick={retry}>Opnieuw laden</Button>}
        </div>
    );
}

export default FavoriteStatus;
