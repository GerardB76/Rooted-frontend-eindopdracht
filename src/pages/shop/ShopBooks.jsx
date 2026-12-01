import {useEffect, useState} from 'react';
import {Outlet} from 'react-router-dom';
import axios from 'axios';
import {books as localBooks} from '../../data/books.js';

function ShopBooks() {
    const [books, setBooks] = useState(localBooks);
    const [bookNotice, setBookNotice] = useState('');

    useEffect(() => {
        if (!__NOVI_ENABLED__) return;

        const controller = new AbortController();

        async function loadBooks() {
            try {
                const {data} = await axios.get('/novi/api/books', {
                    signal: controller.signal,
                    timeout: 10000,
                });
                if (!Array.isArray(data)) {
                    throw new Error('NOVI gaf geen boekenlijst terug.');
                }

                const updatedBooks = localBooks.map((book) => {
                    const record = data.find((item) => item?.id === book.noviId && item.isExample === false);

                    if (!record || ![record.title, record.author, record.description]
                        .every((field) => typeof field === 'string' && field.trim())) {
                        return book;
                    }

                    return {...book, title: record.title, author: record.author, introduction: record.description};
                });

                setBooks(updatedBooks);
                if (updatedBooks.some((book, index) => book === localBooks[index])) {
                    setBookNotice('Voor ontbrekende boeken uit NOVI tonen we de opgeslagen boekinformatie.');
                }
            } catch {
                if (!controller.signal.aborted) {
                    setBookNotice('Boeken ophalen is niet gelukt. Je ziet de opgeslagen boekinformatie.');
                }
            }
        }

        loadBooks();
        return () => controller.abort();
    }, []);

    return <Outlet context={{books, bookNotice}} />;
}

export default ShopBooks;
