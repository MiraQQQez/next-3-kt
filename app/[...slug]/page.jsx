import Link from 'next/link';

// Catch-all маршрут для всех несуществующих путей
export default function CatchAllPage({ params }) {
    const slug = params.slug || [];
    const path = '/' + slug.join('/');
    
    return (
        <div className="catch-all-page">
            <h1>404 - Страница не найдена</h1>
            
            <div className="error-details">
                <p>Запрошенный путь: <code>{path}</code></p>
                <p>Такой страницы не существует на нашем сайте.</p>
            </div>
            
            <div className="suggestions">
                <h2>Возможно, вы имели в виду:</h2>
                
                {path.includes('sidebar') || path.includes('slot') ? (
                    <div className="sidebar-note">
                        <p>⚠️ Похоже, вы пытаетесь получить доступ к слоту сайдбара напрямую.</p>
                        <p>Слоты являются частью layout и не доступны по отдельному URL.</p>
                        <p>Попробуйте перейти на одну из основных страниц:</p>
                    </div>
                ) : null}
                
                <ul>
                    <li><Link href="/">Главная страница</Link></li>
                    <li><Link href="/about">О нас</Link></li>
                    <li><Link href="/price">Цены и тарифы</Link></li>
                    <li><Link href="/contacts">Контакты</Link></li>
                    <li><Link href="/posts">Блог</Link></li>
                    <li><Link href="/post/1">Пример поста</Link></li>
                </ul>
            </div>
            
            <div className="actions">
                <Link href="/" className="primary-btn">
                    ← Вернуться на главную
                </Link>
                <button onClick={() => window.history.back()} className="secondary-btn">
                    ← Назад
                </button>
            </div>
        </div>
    );
}
