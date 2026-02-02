import Link from 'next/link';

// Обработка несуществующих путей в разделе постов
export default function PostCatchAll({ params }) {
    const slug = params.slug || [];
    const path = '/post/' + slug.join('/');
    
    return (
        <div className="catch-all-page">
            <h1>404 - Пост не найден</h1>
            
            <div className="error-details">
                <p>Запрошенный путь: <code>{path}</code></p>
                <p>Такого поста не существует.</p>
            </div>
            
            <div className="suggestions">
                <h2>Доступные посты:</h2>
                <ul>
                    <li><Link href="/post/1">Пост 1</Link></li>
                    <li><Link href="/post/2">Пост 2</Link></li>
                    <li><Link href="/post/3">Пост 3</Link></li>
                </ul>
                
                <h2>Другие разделы:</h2>
                <ul>
                    <li><Link href="/posts">Все посты</Link></li>
                    <li><Link href="/">Главная страница</Link></li>
                </ul>
            </div>
            
            <div className="actions">
                <Link href="/posts" className="primary-btn">
                    ← К списку постов
                </Link>
                <Link href="/" className="secondary-btn">
                    ← На главную
                </Link>
            </div>
        </div>
    );
}
