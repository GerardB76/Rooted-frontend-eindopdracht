import {useEffect, useState} from 'react';
import axios from 'axios';
import localQuotes from './quotes.js';
import './QuoteCarousel.css';

const rotationDelay = 7000;

function isValidQuote(item) {
    return item?.isExample === false
        && typeof item.text === 'string' && item.text.trim() !== ''
        && typeof item.author === 'string' && item.author.trim() !== ''
        && typeof item.source === 'string' && item.source.startsWith('https://')
        && typeof item.translated === 'boolean';
}

function QuoteCarousel() {
    const [quotes, setQuotes] = useState(localQuotes);
    const [notice, setNotice] = useState(__NOVI_ENABLED__ ? 'Citaten laden…' : '');
    const [quoteIndex, setQuoteIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const [isHovered, setIsHovered] = useState(false);
    const quote = quotes[quoteIndex];

    useEffect(() => {
        if (!__NOVI_ENABLED__) return;
        const controller = new AbortController();

        async function loadQuotes() {
            try {
                const {data} = await axios.get('/novi/api/quotes', {
                    signal: controller.signal,
                    timeout: 10000,
                });
                if (!Array.isArray(data)) throw new Error('Geen citatenlijst ontvangen.');

                // De nummers in het startbestand volgen de gekozen volgorde vanaf 1.
                const orderedQuotes = localQuotes.map((localQuote, index) => {
                    const item = data.find((record) => record?.id === index + 1);
                    return isValidQuote(item) ? item : localQuote;
                });
                const hasFallback = orderedQuotes.some((item, index) => item === localQuotes[index]);
                setQuotes(orderedQuotes);
                setNotice(hasFallback ? 'Voor ontbrekende of onvolledige citaten tonen we de lokale versie.' : '');
            } catch {
                if (!controller.signal.aborted) {
                    setNotice('Citaten ophalen is niet gelukt. Je ziet de lokale citaten.');
                }
            }
        }

        loadQuotes();
        return () => controller.abort();
    }, []);

    useEffect(() => {
        if (isPaused || isHovered) {
            return;
        }

        const timer = window.setInterval(() => {
            setQuoteIndex((index) => (index + 1) % quotes.length);
        }, rotationDelay);

        return () => window.clearInterval(timer);
    }, [isPaused, isHovered, quotes.length]);

    function changeQuote(step) {
        setIsPaused(true);
        setQuoteIndex((index) => (index + step + quotes.length) % quotes.length);
    }

    function pauseForKeyboard(event) {
        if (!event.currentTarget.contains(event.relatedTarget) && event.target.matches(':focus-visible')) {
            setIsPaused(true);
        }
    }

    return (
        <section
            className="quote-carousel"
            aria-label="Citaten"
            onPointerEnter={(event) => setIsHovered(event.pointerType === 'mouse')}
            onPointerLeave={() => setIsHovered(false)}
            onFocus={pauseForKeyboard}
        >
            <div className="content-container">
                {notice && <p role="status">{notice}</p>}
                <figure className="quote-content" aria-live={isPaused ? 'polite' : 'off'}>
                    <blockquote cite={quote.source}>
                        <p>“{quote.text}”</p>
                    </blockquote>
                    <figcaption className="quote-author">
                        <strong>{quote.author}</strong>
                        {quote.translated && <span className="quote-translation">eigen vertaling</span>}
                    </figcaption>
                </figure>

                <div className="quote-controls">
                    <p className="quote-count">{quoteIndex + 1} / {quotes.length}</p>
                    <button
                        className="button button-secondary quote-play"
                        type="button"
                        aria-label={isPaused ? 'Afspelen: citaten automatisch wisselen' : 'Pauze: automatisch wisselen stoppen'}
                        onClick={() => setIsPaused((paused) => !paused)}
                    >
                        {isPaused ? 'Afspelen' : 'Pauze'}
                    </button>
                    <button className="button button-secondary quote-arrow" type="button" aria-label="Vorig citaat" onClick={() => changeQuote(-1)}>←</button>
                    <button className="button button-secondary quote-arrow" type="button" aria-label="Volgend citaat" onClick={() => changeQuote(1)}>→</button>
                </div>
            </div>
        </section>
    );
}

export default QuoteCarousel;
