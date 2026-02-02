export default function LeftSidebar() {
    return (
        <aside className="left-sidebar">
            <div className="sidebar-section">
                <h3>Навигация</h3>
                <ul className="sidebar-nav">
                    <li>
                        <a href="/">🏠 Главная</a>
                    </li>
                    <li>
                        <a href="/about">ℹ️ О нас</a>
                    </li>
                    <li>
                        <a href="/price">💰 Цены</a>
                    </li>
                    <li>
                        <a href="/contacts">📞 Контакты</a>
                    </li>
                    <li>
                        <a href="/posts">📝 Блог</a>
                    </li>
                </ul>
            </div>
            
            <div className="sidebar-section">
                <h3>Категории</h3>
                <ul className="category-list">
                    <li><a href="#">Веб-разработка</a></li>
                    <li><a href="#">Мобильные приложения</a></li>
                    <li><a href="#">UI/UX дизайн</a></li>
                    <li><a href="#">Консалтинг</a></li>
                    <li><a href="#">Поддержка</a></li>
                </ul>
            </div>
            
            <div className="sidebar-section">
                <h3>Архив</h3>
                <ul className="archive-list">
                    <li><a href="#">Декабрь 2023</a></li>
                    <li><a href="#">Ноябрь 2023</a></li>
                    <li><a href="#">Октябрь 2023</a></li>
                    <li><a href="#">Сентябрь 2023</a></li>
                </ul>
            </div>
        </aside>
    );
}
