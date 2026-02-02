// Примеры кастомных сайдбаров для разных страниц

// Кастомный левый сайдбар для страницы цен
export function PriceLeftSidebar() {
    return (
        <aside className="left-sidebar">
            <div className="sidebar-section">
                <h3>💰 Фильтр цен</h3>
                <div className="price-filter">
                    <label>
                        <input type="checkbox" /> До 1000 ₽
                    </label>
                    <label>
                        <input type="checkbox" /> 1000 - 5000 ₽
                    </label>
                    <label>
                        <input type="checkbox" /> 5000 - 10000 ₽
                    </label>
                    <label>
                        <input type="checkbox" /> От 10000 ₽
                    </label>
                </div>
            </div>
            
            <div className="sidebar-section">
                <h3>🏷️ Скидки</h3>
                <ul>
                    <li><a href="#">Скидка 10% для новых клиентов</a></li>
                    <li><a href="#">Сезонные предложения</a></li>
                    <li><a href="#">Акции "Приведи друга"</a></li>
                </ul>
            </div>
        </aside>
    );
}

// Кастомный правый сайдбар для страницы цен
export function PriceRightSidebar() {
    return (
        <aside className="right-sidebar">
            <div className="sidebar-section">
                <h3>🔥 Горячие предложения</h3>
                <div className="hot-offers">
                    <div className="offer-item">
                        <span className="offer-badge">-30%</span>
                        <h4>Профессиональный тариф</h4>
                        <p>Только до конца месяца!</p>
                    </div>
                    <div className="offer-item">
                        <span className="offer-badge">NEW</span>
                        <h4>Новый тариф "Старт+"</h4>
                        <p>Больше возможностей за те же деньги</p>
                    </div>
                </div>
            </div>
            
            <div className="sidebar-section">
                <h3>💳 Способы оплаты</h3>
                <div className="payment-methods">
                    <div className="payment-icon">💳</div>
                    <span>Банковские карты</span>
                    <div className="payment-icon">📱</div>
                    <span>Мобильная оплата</span>
                    <div className="payment-icon">🏦</div>
                    <span>Банковский перевод</span>
                </div>
            </div>
        </aside>
    );
}

// Кастомный левый сайдбар для блога
export function BlogLeftSidebar() {
    return (
        <aside className="left-sidebar">
            <div className="sidebar-section">
                <h3>📂 Рубрики</h3>
                <ul className="category-list">
                    <li><a href="#">Веб-разработка (15)</a></li>
                    <li><a href="#">Mobile (8)</a></li>
                    <li><a href="#">Design (12)</a></li>
                    <li><a href="#">Business (6)</a></li>
                    <li><a href="#">News (23)</a></li>
                </ul>
            </div>
            
            <div className="sidebar-section">
                <h3>👥 Авторы</h3>
                <ul className="authors-list">
                    <li>
                        <a href="#">Иван Иванов</a>
                        <span className="posts-count">42 поста</span>
                    </li>
                    <li>
                        <a href="#">Мария Петрова</a>
                        <span className="posts-count">38 постов</span>
                    </li>
                    <li>
                        <a href="#">Алексей Сидоров</a>
                        <span className="posts-count">25 постов</span>
                    </li>
                </ul>
            </div>
        </aside>
    );
}

// Кастомный правый сайдбар для блога
export function BlogRightSidebar() {
    return (
        <aside className="right-sidebar">
            <div className="sidebar-section">
                <h3>🔥 Популярное</h3>
                <ul className="popular-posts">
                    <li>
                        <span className="pop-number">1</span>
                        <a href="#">Как создать свой первый сайт на Next.js</a>
                    </li>
                    <li>
                        <span className="pop-number">2</span>
                        <a href="#">10 советов по оптимизации React приложений</a>
                    </li>
                    <li>
                        <span className="pop-number">3</span>
                        <a href="#">TypeScript для начинающих</a>
                    </li>
                    <li>
                        <span className="pop-number">4</span>
                        <a href="#">Современные подходы к веб-дизайну</a>
                    </li>
                    <li>
                        <span className="pop-number">5</span>
                        <a href="#">Монетизация SaaS проектов</a>
                    </li>
                </ul>
            </div>
            
            <div className="sidebar-section">
                <h3>📊 Статистика блога</h3>
                <div className="blog-stats">
                    <div className="stat-item">
                        <span className="stat-number">1,234</span>
                        <span className="stat-label">Постов</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">56,789</span>
                        <span className="stat-label">Комментариев</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">12,345</span>
                        <span className="stat-label">Подписчиков</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
