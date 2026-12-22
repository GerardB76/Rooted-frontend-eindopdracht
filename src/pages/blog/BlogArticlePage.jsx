import {useEffect, useState} from 'react';
import {Link, useOutletContext, useParams} from 'react-router-dom';
import axios from 'axios';
import ArticleText from './ArticleText.jsx';
import {toArticle} from './toArticle.js';
import articleContent from '../../data/article-content.jsx';
import NotFoundPage from '../NotFoundPage.jsx';
import './Blog.css';

function BlogArticlePage() {
    const {articleId} = useParams();
    const {articles, loading, notice} = useOutletContext();
    const article = articles.find((item) => item.id === articleId);

    if (!article) {
        if (loading) return <p role="status" className="content-container section-spacing">Artikel laden…</p>;
        return <NotFoundPage article />;
    }

    return <ArticleDetail key={articleId} summary={article} articles={articles} listNotice={notice} />;
}

function ArticleDetail({summary, articles, listNotice}) {
    const [detail, setDetail] = useState(null);
    const [notice, setNotice] = useState(__NOVI_ENABLED__ ? 'Artikel laden…' : '');
    const article = detail ?? summary;
    const related = articles.filter((item) => item.id !== article.id && item.topic === article.topic).slice(0, 3);

    useEffect(() => {
        if (!__NOVI_ENABLED__) return;
        const controller = new AbortController();
        async function loadArticle() {
            try {
                const {data} = await axios.get(`/novi/api/blogs/${summary.noviId}`, {
                    signal: controller.signal, timeout: 10000,
                });
                const result = toArticle(data);
                if (!result?.content || result.id !== summary.id || result.noviId !== summary.noviId) {
                    throw new Error('Onjuist artikel.');
                }
                setDetail(result);
                setNotice('');
            } catch {
                if (!controller.signal.aborted) {
                    setNotice('Het artikel kon niet opnieuw worden opgehaald. Je ziet de beschikbare versie.');
                }
            }
        }
        loadArticle();
        return () => controller.abort();
    }, [summary.id, summary.noviId]);

    return (
        <article aria-labelledby="blog-article-title">
            <header className="blog-article-header">
                <div className="content-container blog-article-heading">
                    <div className="blog-article-intro">
                        <Link className="blog-back-link" to="/blog">← Terug naar alle artikelen</Link>
                        <p className="article-card-topic">{article.topic}</p>
                        <h1 id="blog-article-title">{article.title}</h1>
                        <p>{article.introduction}</p>
                    </div>
                    {article.image && <img className="blog-article-photo" src={article.image} alt={article.imageAlt} />}
                </div>
            </header>
            <div className="content-container section-spacing blog-article-body">
                {notice && <p role="status">{notice}</p>}
                {article.content ? <ArticleText content={article.content} /> :
                    Object.hasOwn(articleContent, article.id) ? articleContent[article.id] : <p>Tekst niet beschikbaar.</p>}
                {listNotice && <p role="status">{listNotice}</p>}
                {related.length > 0 && (
                    <section>
                        <h2>Meer over {article.topic}</h2>
                        {related.map((item) => <p key={item.id}><Link to={`/blog/${item.id}`}>{item.title}</Link></p>)}
                    </section>
                )}
            </div>
        </article>
    );
}

export default BlogArticlePage;
