import {articles} from '../../data/articles.js';

// Het laatste deel van het webadres (slug) koppelt NOVI aan de lokale foto.
export function toArticle(record) {
    if (!Number.isSafeInteger(record?.id) || record.id < 1 || record.isExample !== false
        || typeof record.slug !== 'string' || !/^[a-z0-9-]+$/.test(record.slug)
        || ![record.title, record.summary, record.theme].every((text) => typeof text === 'string' && text.trim())) {
        return null;
    }

    const local = articles.find((item) => item.id === record.slug);
    return {
        ...local,
        id: record.slug,
        noviId: record.id,
        title: record.title,
        introduction: record.summary,
        topic: record.theme,
        date: Date.parse(record.publishedAt) || 0,
        isFeatured: record.isFeatured === true,
        content: typeof record.content === 'string' ? record.content.trim() : '',
    };
}
