import {useState} from 'react';
import {useOutletContext} from 'react-router-dom';
import ArticleCard from '../../components/article-card/ArticleCard.jsx';
import Button from '../../components/button/Button.jsx';
import './Blog.css';

function BlogPage() {
    const {articles, featuredArticle, otherArticles, loading, notice} = useOutletContext();
    const [input, setInput] = useState('');
    const [search, setSearch] = useState('');
    const [topic, setTopic] = useState('');
    const [limit, setLimit] = useState(6);
    const topics = [...new Set(articles.map((item) => item.topic))];
    const filtered = Boolean(search || topic);
    const results = filtered ? articles.filter((item) => {
        if (topic) return item.topic === topic;
        return item.title.toLowerCase().includes(search) || item.introduction.toLowerCase().includes(search);
    }) : otherArticles;

    function submitSearch(event) {
        event.preventDefault();
        setSearch(input.trim().toLowerCase());
        setTopic('');
        setLimit(6);
    }

    function changeTopic(event) {
        setTopic(event.target.value);
        setInput('');
        setSearch('');
        setLimit(6);
    }

    return (
        <section className="content-container section-spacing" aria-labelledby="blog-title">
            <header className="blog-intro">
                <h1 id="blog-title">Inzicht en inspiratie</h1>
                <p>Artikelen over systemisch werk, verbinding en de patronen die ons vormen.</p>
            </header>
            <form className="blog-filters" role="search" onSubmit={submitSearch}>
                <label>Zoek in titel of introductie
                    <input type="search" value={input} onChange={(event) => setInput(event.target.value)} />
                </label>
                <Button type="submit">Zoeken</Button>
                <label>Thema
                    <select value={topic} onChange={changeTopic}>
                        <option value="">Alle thema's</option>
                        {topics.map((name) => <option key={name}>{name}</option>)}
                    </select>
                </label>
            </form>
            {(loading || notice) && <p role="status">{loading ? 'Artikelen laden…' : notice}</p>}
            {!filtered && <ArticleCard article={featuredArticle} featured />}
            {(filtered || results.length > 0) && <section className="blog-more" aria-labelledby="more-articles-title">
                <h2 id="more-articles-title">{filtered ? 'Resultaten' : 'Meer artikelen'}</h2>
                {!loading && !results.length && <p role="status">Geen artikelen gevonden. Probeer een andere zoekterm.</p>}
                <div className="blog-article-list">
                    {results.slice(0, limit).map((article) => <ArticleCard key={article.id} article={article} />)}
                </div>
                {results.length > limit && (
                    <div className="blog-load-more">
                        <Button onClick={() => setLimit(limit + 3)}>Meer artikelen laden</Button>
                    </div>
                )}
            </section>}
        </section>
    );
}

export default BlogPage;
