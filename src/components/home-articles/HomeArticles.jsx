import {Link, useOutletContext} from 'react-router-dom';
import ArticleCard from '../article-card/ArticleCard.jsx';
import './HomeArticles.css';

function HomeArticles() {
    const {featuredArticle, otherArticles, loading, notice} = useOutletContext();
    const articles = [featuredArticle, ...otherArticles.slice(0, 2)];

    return (
        <section className="section-spacing" aria-labelledby="home-articles-title">
            <div className="content-container">
                <div className="home-articles-heading">
                    <h2 id="home-articles-title">Nieuwe perspectieven</h2>
                    <Link to="/blog">Alle artikelen</Link>
                </div>
                {(loading || notice) && <p role="status">{loading ? 'Artikelen laden…' : notice}</p>}
                <div className="home-articles-list">
                    {articles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default HomeArticles;
