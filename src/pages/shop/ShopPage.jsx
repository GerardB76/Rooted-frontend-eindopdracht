import {useEffect, useState} from 'react';
import axios from 'axios';
import {Link, useOutletContext} from 'react-router-dom';
import kennismakenPhoto from '../../assets/workshop-kennismaken-systemisch-werk.jpg';
import patronenPhoto from '../../assets/training-patronen-in-verbinding.jpg';
import jouwPlekPhoto from '../../assets/workshop-jouw-plek-in-het-geheel.jpg';
import Button from '../../components/button/Button.jsx';
import BookCover from './BookCover.jsx';
import FavoriteStatus from '../../components/FavoriteStatus.jsx';
import './Shop.css';

const localWorkshops = [
    {
        id: 1,
        type: 'Workshop',
        title: 'Kennismaken met systemisch werk',
        photo: kennismakenPhoto,
        description: 'Ontdek met eenvoudige oefeningen wat een systemische blik kan betekenen.',
    },
    {
        id: 2,
        type: 'Training',
        title: 'Patronen in verbinding',
        photo: patronenPhoto,
        description: 'Onderzoek in een kleine groep hoe patronen in relaties zichtbaar worden.',
    },
    {
        id: 3,
        type: 'Workshop',
        title: 'Jouw plek in het geheel',
        photo: jouwPlekPhoto,
        description: 'Sta stil bij jouw plek binnen familie, werk en andere groepen.',
    },
];

function WorkshopCard({workshop, featured = false}) {
    return (
        <article className={featured ? 'workshop-card workshop-featured' : 'workshop-card'}>
            <img className="workshop-photo" src={workshop.photo} alt="" width="220" height="164" />
            <div className="workshop-copy">
                <p className="shop-label">{workshop.type}</p>
                <h3>{workshop.title}</h3>
                <p>{workshop.description}</p>
                <Button className="workshop-order" disabled>Bestellen nog niet beschikbaar</Button>
            </div>
        </article>
    );
}

function ShopPage() {
    const {books, bookNotice} = useOutletContext();
    const [workshops, setWorkshops] = useState(localWorkshops);
    const [workshopNotice, setWorkshopNotice] = useState(__NOVI_ENABLED__ ? 'Workshops laden…' : '');
    const [featuredWorkshop, ...otherWorkshops] = workshops;

    useEffect(() => {
        if (!__NOVI_ENABLED__) return;
        const controller = new AbortController();

        async function loadWorkshops() {
            try {
                const {data} = await axios.get('/novi/api/workshops', {
                    signal: controller.signal,
                    timeout: 10000,
                });
                if (!Array.isArray(data)) throw new Error('Geen workshoplijst ontvangen.');

                const updated = localWorkshops.map((workshop) => {
                    const record = data.find((item) => item?.id === workshop.id);
                    if (typeof record?.title !== 'string' || !record.title.trim()
                        || typeof record.description !== 'string' || !record.description.trim()) {
                        return workshop;
                    }

                    // Het eerdere NOVI-startbestand bevatte tijdelijke uitleg in plaats van kaartteksten.
                    if (record.isExample && /^(Voorbeeldworkshop |Voorbeeldtraining )/.test(record.description)) {
                        return workshop;
                    }
                    return {...workshop, title: record.title, description: record.description};
                });

                setWorkshops(updated);
                const hasFallback = updated.some((item, index) => item === localWorkshops[index]);
                setWorkshopNotice(hasFallback ? 'Voor ontbrekende of verouderde workshops tonen we de lokale teksten.' : '');
            } catch {
                if (!controller.signal.aborted) {
                    setWorkshopNotice('Workshops ophalen is niet gelukt. Je ziet de lokale teksten.');
                }
            }
        }

        loadWorkshops();
        return () => controller.abort();
    }, []);

    return (
        <div className="shop-page">
            <header className="shop-intro">
                <div className="content-container">
                    <h1>Shop</h1>
                    <p>Ontdek workshops, trainingen en boeken over systemisch werk.</p>
                </div>
            </header>
            <section className="content-container section-spacing" aria-labelledby="workshops-title">
                <div className="shop-section-heading">
                    <h2 id="workshops-title">Workshops &amp; trainingen</h2>
                    <p>Ruimte om te onderzoeken, ervaren en leren in een groep. Dit is een voorbeeld van het aanbod.</p>
                    {workshopNotice && <p role="status">{workshopNotice}</p>}
                </div>
                <div className="workshop-list">
                    <WorkshopCard workshop={featuredWorkshop} featured />
                    <div className="workshop-secondary">
                        {otherWorkshops.map((workshop) => <WorkshopCard key={workshop.id} workshop={workshop} />)}
                    </div>
                </div>
            </section>
            <section className="shop-books section-spacing" aria-labelledby="boeken">
                <div className="content-container">
                    <div className="shop-section-heading">
                        <h2 id="boeken" tabIndex={-1}>Boeken</h2>
                        <p>Een selectie om thuis op je eigen tempo verder te ontdekken.</p>
                        <FavoriteStatus />
                        {bookNotice && <p role="status">{bookNotice}</p>}
                    </div>
                    <div className="shop-book-list">
                        {books.map((book) => (
                            <article className="shop-book-card" key={book.id}>
                                <BookCover book={book} />
                                <h3>{book.title}</h3>
                                <p className="shop-book-author">{book.author}</p>
                                <p>{book.introduction}</p>
                                <div className="shop-book-action">
                                    <p className="shop-price">{book.price} <small>Uitgeversprijs</small></p>
                                    <Link to={`/shop/${book.id}`} aria-label={`Bekijk boek: ${book.title}`}>
                                        Bekijk boek <span aria-hidden="true">↗</span>
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default ShopPage;
