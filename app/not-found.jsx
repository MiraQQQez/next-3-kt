import Link from 'next/link';

// Компонент для всех несуществующих страниц
export default function NotFound() {
    return (
        <div className="not-found-page">
            <h1>404 - Страница не найдена</h1>
            <p>Извините, но запрашиваемая страница не существует.</p>
            
            <div className="not-found-content">
                <h2>Возможно, вы искали:</h2>
                <ul>
                    <li><Link href="/">Главная страница</Link></li>
                    <li><Link href="/about">О нас</Link></li>
                    <li><Link href="/price">Цены</Link></li>
                    <li><Link href="/contacts">Контакты</Link></li>
                    <li><Link href="/posts">Блог</Link></li>
                </ul>
                
                <div className="not-found-image">
                    <p>🔍 Поиск продолжается...</p>
                </div>
            </div>
            
            <Link href="/" className="back-home-btn">
                ← Вернуться на главную
            </Link>
        </div>
    );
}
