import {useEffect, useState} from 'react';
import {Outlet} from 'react-router-dom';
import axios from 'axios';
import {articles as localArticles} from '../../data/articles.js';
import {toArticle} from './toArticle.js';

function BlogArticles() {
    const [articles, setArticles] = useState(localArticles);
    const [loading, setLoading] = useState(__NOVI_ENABLED__);
    const [notice, setNotice] = useState('');

    useEffect(() => {
        if (!__NOVI_ENABLED__) return;
        const controller = new AbortController();

        async function loadArticles() {
            try {
                const {data} = await axios.get('/novi/api/blogs', {
                    signal: controller.signal, timeout: 10000,
                });
                if (!Array.isArray(data)) throw new Error('Geen artikellijst ontvangen.');
                const results = data.map(toArticle).filter(Boolean);
                if (!results.length) throw new Error('Geen bruikbare artikelen.');
                results.sort((a, b) => b.date - a.date || a.noviId - b.noviId);
                setArticles(results);
                if (results.length !== data.length) setNotice('Niet alle artikelen konden worden geladen.');
            } catch {
                if (!controller.signal.aborted) {
                    setNotice('Artikelen ophalen is niet gelukt. Je ziet de lokale artikelen.');
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        loadArticles();
        return () => controller.abort();
    }, []);

    const featuredArticle = articles.find((item) => item.isFeatured) ?? articles[0];
    const otherArticles = articles.filter((item) => item !== featuredArticle);
    return <Outlet context={{articles, featuredArticle, otherArticles, loading, notice}} />;
}

export default BlogArticles;
