import {useContext} from 'react';
import {Link} from 'react-router-dom';
import Button from '../../components/button/Button.jsx';
import {AuthContext} from '../../context/AuthContext.jsx';
import {FavoritesContext} from '../../context/FavoritesContext.jsx';

function BookCover({book}) {
    const {session} = useContext(AuthContext);
    const {favorites, busy, toggleFavorite} = useContext(FavoritesContext);
    const saved = favorites?.some((item) => item.bookId === book.noviId);

    return (
        <div className={`book-cover-area book-cover-area-${book.cover}`}>
            <img className="book-cover" src={book.coverImage} alt="" />
            {session ? (
                <Button className="book-favorite" aria-label={`Favoriet: ${book.title}`}
                    aria-pressed={saved} disabled={!favorites || busy} onClick={() => toggleFavorite(book)}>
                    <span aria-hidden="true">{saved ? '♥' : '♡'}</span>
                </Button>
            ) : (
                <Link className="button book-favorite" to="/inloggen" state={{bookId: book.id}}
                    aria-label={`Inloggen voor ${book.title}`}>
                    <span aria-hidden="true">♡</span>
                </Link>
            )}
        </div>
    );
}

export default BookCover;
