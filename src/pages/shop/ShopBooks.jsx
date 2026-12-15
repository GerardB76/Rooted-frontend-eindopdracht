import {useContext, useEffect, useState} from 'react';
import {Outlet, useMatch} from 'react-router-dom';
import {FavoritesContext} from '../../context/FavoritesContext.jsx';
import axios from 'axios';
import {books as localBooks} from '../../data/books.js';

function mergeBook(book, record) {
    if (record?.id !== book.noviId || record.isExample !== false
        || ![record.title, record.author, record.description].every((field) => typeof field === 'string' && field.trim())
        || !Number.isFinite(record.price) || record.price < 0 || !Number.isInteger(record.publicationYear)) {
        return book;
    }
    return {
        ...book,
        title: record.title,
        author: record.author,
        introduction: record.description,
        price: record.price.toLocaleString('nl-NL', {style: 'currency', currency: 'EUR'}),
        edition: `${book.publisher} · ${record.publicationYear}`,
        facts: book.facts.filter(([label]) => label !== 'Vermelde editie' || book.edition.endsWith(String(record.publicationYear))),
    };
}

async function loadBook(book, signal) {
    const {data} = await axios.get(`/novi/api/books/${book.noviId}`, {signal, timeout: 10000});
    return mergeBook(book, data);
}

async function loadBooks(signal) {
    const {data} = await axios.get('/novi/api/books', {signal, timeout: 10000});
    if (!Array.isArray(data)) throw new Error('Geen boekenlijst ontvangen.');
    return localBooks.map((book) => mergeBook(book, data.find((item) => item?.id === book.noviId)));
}

function ShopBooks() {
    const [books, setBooks] = useState(localBooks);
    const [bookNotice, setBookNotice] = useState('');
    const [listLoaded, setListLoaded] = useState(false);
    const detail = useMatch('/shop/:bookId');
    const {favorites} = useContext(FavoritesContext);
    const showAccount = useMatch('/mijn-account');
    const needList = !detail && (!showAccount || Boolean(favorites?.length));
    const selected = localBooks.find((book) => book.id === detail?.params.bookId);

    useEffect(() => {
        if (!__NOVI_ENABLED__ || listLoaded || (!needList && !selected)) return;

        const controller = new AbortController();
        setBookNotice(selected ? 'Boek laden…' : 'Boeken laden…');

        async function updateBooks() {
            try {
                if (selected) {
                    const result = await loadBook(selected, controller.signal);
                    setBooks(localBooks.map((book) => book === selected ? result : book));
                    setBookNotice(result === selected ? 'Je ziet de lokale boekinformatie.' : '');
                } else {
                    const results = await loadBooks(controller.signal);
                    const incomplete = results.some((book, index) => book === localBooks[index]);
                    setBooks(results);
                    setListLoaded(!incomplete);
                    setBookNotice(incomplete ? 'Voor ontbrekende boeken tonen we de lokale boekinformatie.' : '');
                }
            } catch {
                if (!controller.signal.aborted) {
                    setBooks(localBooks);
                    setBookNotice('Boeken ophalen is niet gelukt. Je ziet de opgeslagen boekinformatie.');
                }
            }
        }

        updateBooks();
        return () => controller.abort();
    }, [needList, selected, listLoaded]);

    return <Outlet context={{books, bookNotice}} />;
}

export default ShopBooks;
