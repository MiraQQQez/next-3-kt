import Link from 'next/link';

export default function Header() {
    return (
        <header className="site-header">
            <div className="header-content">
                <div className="logo">
                    <Link href="/">
                        <h1>Мой супер сайт</h1>
                    </Link>
                </div>
                
                <nav className="main-nav">
                    <ul>
                        <li>
                            <Link href="/" className="nav-link">
                                Главная
                            </Link>
                        </li>
                        <li>
                            <Link href="/about" className="nav-link">
                                О нас
                            </Link>
                        </li>
                        <li>
                            <Link href="/price" className="nav-link">
                                Цены
                            </Link>
                        </li>
                        <li>
                            <Link href="/contacts" className="nav-link">
                                Контакты
                            </Link>
                        </li>
                        <li>
                            <Link href="/posts" className="nav-link">
                                Блог
                            </Link>
                        </li>
                    </ul>
                </nav>
                
                <div className="header-actions">
                    <button className="search-btn">
                        🔍
                    </button>
                    <button className="menu-btn">
                        ☰
                    </button>
                </div>
            </div>
        </header>
    );
}
