import SidebarLayout from '../components/SidebarLayout';
import { BlogLeftSidebar, BlogRightSidebar } from '../components/CustomSidebars';

// Уникальный макет для раздела пользователей
export default function UsersLayout({ children }) {
    return (
        <div className="users-layout">
            {/* Хедер раздела */}
            <div className="section-header">
                <div className="section-breadcrumb">
                    <a href="/">Главная</a> / <span>Пользователи</span>
                </div>
                <h1 className="section-title">👥 Раздел пользователей</h1>
                <p className="section-description">
                    Сообщество наших пользователей. Здесь вы можете найти профиль каждого участника.
                </p>
            </div>
            
            {/* Используем SidebarLayout с кастомными сайдбарами */}
            <SidebarLayout 
                leftSidebar={<UsersLeftSidebar />}
                rightSidebar={<UsersRightSidebar />}
            >
                {/* Дополнительный контент над основным контентом */}
                <div className="users-stats-bar">
                    <div className="stat">
                        <span className="stat-number">1,234</span>
                        <span className="stat-label">Всего пользователей</span>
                    </div>
                    <div className="stat">
                        <span className="stat-number">567</span>
                        <span className="stat-label">Активных сегодня</span>
                    </div>
                    <div className="stat">
                        <span className="stat-number">89</span>
                        <span className="stat-label">Новых за неделю</span>
                    </div>
                </div>
                
                {/* Основной контент страницы */}
                <div className="users-content">
                    {children}
                </div>
            </SidebarLayout>
        </div>
    );
}

// Левый сайдбар для раздела пользователей
function UsersLeftSidebar() {
    return (
        <aside className="left-sidebar">
            <div className="sidebar-section">
                <h3>🔍 Поиск пользователей</h3>
                <div className="search-form">
                    <input type="text" placeholder="Введите имя пользователя..." />
                    <button>Найти</button>
                </div>
            </div>
            
            <div className="sidebar-section">
                <h3>📊 Фильтры</h3>
                <div className="filters">
                    <label>
                        <input type="checkbox" /> Онлайн
                    </label>
                    <label>
                        <input type="checkbox" /> С аватаром
                    </label>
                    <label>
                        <input type="checkbox" /> Верифицированные
                    </label>
                    <label>
                        <input type="checkbox" /> Новые (за месяц)
                    </label>
                </div>
            </div>
            
            <div className="sidebar-section">
                <h3>👤 Роли</h3>
                <ul className="roles-list">
                    <li><a href="#">Администраторы (3)</a></li>
                    <li><a href="#">Модераторы (12)</a></li>
                    <li><a href="#">Авторы (56)</a></li>
                    <li><a href="#">Пользователи (1,163)</a></li>
                </ul>
            </div>
            
            <div className="sidebar-section">
                <h3>🌍 Страны</h3>
                <ul className="countries-list">
                    <li><a href="#">🇷🇺 Россия (523)</a></li>
                    <li><a href="#">🇺🇦 Украина (234)</a></li>
                    <li><a href="#">🇧🇾 Беларусь (156)</a></li>
                    <li><a href="#">🇰🇿 Казахстан (89)</a></li>
                </ul>
            </div>
        </aside>
    );
}

// Правый сайдбар для раздела пользователей
function UsersRightSidebar() {
    return (
        <aside className="right-sidebar">
            <div className="sidebar-section">
                <h3>🔥 Топ пользователи</h3>
                <ul className="top-users">
                    <li>
                        <div className="user-rank">1</div>
                        <div className="user-info">
                            <a href="/users/1">admin</a>
                            <span className="user-stats">1,234 поста</span>
                        </div>
                    </li>
                    <li>
                        <div className="user-rank">2</div>
                        <div className="user-info">
                            <a href="/users/2">john_doe</a>
                            <span className="user-stats">987 постов</span>
                        </div>
                    </li>
                    <li>
                        <div className="user-rank">3</div>
                        <div className="user-info">
                            <a href="/users/3">jane_smith</a>
                            <span className="user-stats">756 постов</span>
                        </div>
                    </li>
                </ul>
            </div>
            
            <div className="sidebar-section">
                <h3>🎉 Последние регистрации</h3>
                <ul className="recent-users">
                    <li>
                        <span className="new-badge">NEW</span>
                        <a href="/users/456">new_user_123</a>
                        <span className="join-time">5 мин назад</span>
                    </li>
                    <li>
                        <span className="new-badge">NEW</span>
                        <a href="/users/457">alex_2024</a>
                        <span className="join-time">1 час назад</span>
                    </li>
                    <li>
                        <span className="new-badge">NEW</span>
                        <a href="/users/458">creative_mind</a>
                        <span className="join-time">2 часа назад</span>
                    </li>
                </ul>
            </div>
            
            <div className="sidebar-section">
                <h3>📈 Активность</h3>
                <div className="activity-chart">
                    <div className="chart-bar" style={{height: '80%'}}></div>
                    <div className="chart-bar" style={{height: '60%'}}></div>
                    <div className="chart-bar" style={{height: '90%'}}></div>
                    <div className="chart-bar" style={{height: '70%'}}></div>
                    <div className="chart-bar" style={{height: '85%'}}></div>
                    <div className="chart-labels">
                        <span>Пн</span>
                        <span>Вт</span>
                        <span>Ср</span>
                        <span>Чт</span>
                        <span>Пт</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
