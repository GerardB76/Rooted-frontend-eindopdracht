import {Link} from 'react-router-dom';

// Alleen de opmaak uit de Rooted-artikelen. Andere tekst blijft gewone tekst.
function inlineText(text) {
    const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(\/shop\/[a-z0-9-]+\))/g);
    return parts.map((part, index) => {
        if (index % 2 === 0) return part;
        if (part.startsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
        if (part.startsWith('*')) return <em key={index}>{part.slice(1, -1)}</em>;
        const [label, path] = part.slice(1, -1).split('](');
        return <Link key={index} to={path}>{label}</Link>;
    });
}

function ArticleText({content}) {
    return content.replaceAll('\r\n', '\n').split(/\n{2,}/).map((block, index) => {
        if (block.startsWith('## ')) return <h2 key={index}>{inlineText(block.slice(3))}</h2>;
        if (block.startsWith('> ')) return <blockquote key={index}>{inlineText(block.slice(2))}</blockquote>;
        if (block.startsWith('1. ')) {
            return (
                <ol key={index}>
                    {block.split('\n').map((line, number) => (
                        <li key={number}>{inlineText(line.replace(/^\d+\. /, ''))}</li>
                    ))}
                </ol>
            );
        }
        return <p key={index}>{inlineText(block)}</p>;
    });
}

export default ArticleText;
