import {useContext, useEffect, useRef, useState} from 'react';
import {Link, Navigate, useOutletContext} from 'react-router-dom';
import FavoriteStatus from '../../components/FavoriteStatus.jsx';
import {FavoritesContext} from '../../context/FavoritesContext.jsx';
import Button from '../../components/button/Button.jsx';
import {AuthContext} from '../../context/AuthContext.jsx';
import './Account.css';

function MyAccountPage() {
    const {session, setSession} = useContext(AuthContext);
    const {books, bookNotice} = useOutletContext();
    const {favorites, busy, toggleFavorite} = useContext(FavoritesContext);
    const savedBooks = books.filter((book) => favorites?.some((item) => item.bookId === book.noviId));
    const [didLogOut, setDidLogOut] = useState(false);
    const heading = useRef(null);

    useEffect(() => {
        heading.current?.focus({preventScroll: true});
    }, []);

    function handleLogout() {
        setDidLogOut(true);
        setSession(null);
    }

    if (!session?.token) return <Navigate to={didLogOut ? '/' : '/inloggen'} replace />;

    return (
        <section className="account-page" aria-labelledby="my-account-title">
            <div className="content-container section-spacing">
                <h1 id="my-account-title" tabIndex={-1} ref={heading}>Mijn account</h1>
                <p className="account-email">Je bent ingelogd als <strong>{session.email}</strong>.</p>
                <Button className="button-secondary" onClick={handleLogout}>Uitloggen</Button>
                <section className="account-favorites" aria-labelledby="favorites-title">
                    <h2 id="favorites-title">Mijn favorieten</h2>
                    <FavoriteStatus account />
                    {savedBooks.length > 0 && bookNotice && <p role="status">{bookNotice}</p>}
                    {favorites?.length === 0 && <p>Je hebt nog geen boeken bewaard.</p>}
                    {savedBooks.length > 0 && (
                        <ul>
                            {savedBooks.map((book) => (
                                <li key={book.id}>
                                    <Link to={`/shop/${book.id}`}>
                                        <img src={book.coverImage} alt="" width="58" />
                                        {book.title}
                                    </Link>
                                    <Button className="button-secondary" disabled={busy}
                                        aria-label={`Verwijder ${book.title} uit je favorieten`}
                                        onClick={() => toggleFavorite(book)}>
                                        Verwijderen
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    )}
                    <Link to="/shop#boeken">Bekijk boeken in de Shop</Link>
                </section>
                <section className="account-rates" aria-labelledby="account-rates-title">
                    <h2 id="account-rates-title">Tarieven</h2>
                    <Link to="/tarieven">Bekijk of download het tarievenoverzicht</Link>
                </section>
            </div>
        </section>
    );
}

export default MyAccountPage;
