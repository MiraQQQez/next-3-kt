// Массив пользователей
const users = [
    {
        id: '1',
        username: 'admin',
        name: 'Администратор',
        email: 'admin@example.com',
        role: 'admin',
        avatar: '👨‍💼',
        status: 'online',
        posts: 1234,
        followers: 5678,
        following: 123,
        joined: '2020-01-01',
        verified: true,
        bio: 'Главный администратор сайта'
    },
    {
        id: '2',
        username: 'john_doe',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'author',
        avatar: '👨‍💻',
        status: 'online',
        posts: 987,
        followers: 2345,
        following: 456,
        joined: '2020-06-15',
        verified: true,
        bio: 'Full-stack разработчик. Люблю React и Node.js'
    },
    {
        id: '3',
        username: 'jane_smith',
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'author',
        avatar: '👩‍💻',
        status: 'offline',
        posts: 756,
        followers: 1890,
        following: 234,
        joined: '2021-03-20',
        verified: true,
        bio: 'UI/UX дизайнер с 5-летним опытом'
    },
    {
        id: '4',
        username: 'mike_wilson',
        name: 'Mike Wilson',
        email: 'mike@example.com',
        role: 'user',
        avatar: '👤',
        status: 'online',
        posts: 234,
        followers: 567,
        following: 89,
        joined: '2022-11-10',
        verified: false,
        bio: 'Начинающий разработчик'
    },
    {
        id: '5',
        username: 'sarah_jones',
        name: 'Sarah Jones',
        email: 'sarah@example.com',
        role: 'moderator',
        avatar: '👩‍💼',
        status: 'away',
        posts: 456,
        followers: 1234,
        following: 345,
        joined: '2021-08-05',
        verified: true,
        bio: 'Модератор сообщества. Помогаю новичкам'
    }
];

// Метаданные для раздела пользователей
export const metadata = {
    title: 'Пользователи - Мой супер сайт',
    description: 'Сообщество пользователей нашего сайта. Найдите интересных людей и их профили.',
    keywords: 'пользователи, профиль, сообщество, участники'
};

export default function UsersPage() {
    return (
        <div className="users-page">
            <div className="users-header">
                <h2>Все пользователи</h2>
                <div className="view-options">
                    <button className="active">📋 Список</button>
                    <button>📊 Карточки</button>
                    <button>🗺️ Карта</button>
                </div>
            </div>
            
            <div className="users-grid">
                {users.map((user) => (
                    <div key={user.id} className="user-card">
                        <div className="user-avatar">
                            <span className="avatar-emoji">{user.avatar}</span>
                            {user.verified && <span className="verified-badge">✓</span>}
                            <span className={`status-indicator ${user.status}`}></span>
                        </div>
                        
                        <div className="user-details">
                            <div className="user-name">
                                <h3>
                                    <a href={`/users/${user.id}`}>{user.name}</a>
                                </h3>
                                <span className="username">@{user.username}</span>
                                <span className={`role-badge ${user.role}`}>
                                    {user.role === 'admin' ? 'Админ' : 
                                     user.role === 'moderator' ? 'Модератор' : 
                                     user.role === 'author' ? 'Автор' : 'Пользователь'}
                                </span>
                            </div>
                            
                            <p className="user-bio">{user.bio}</p>
                            
                            <div className="user-stats">
                                <div className="stat">
                                    <span className="stat-value">{user.posts}</span>
                                    <span className="stat-label">постов</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-value">{user.followers}</span>
                                    <span className="stat-label">подписчиков</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-value">{user.following}</span>
                                    <span className="stat-label">подписок</span>
                                </div>
                            </div>
                            
                            <div className="user-actions">
                                <button className="follow-btn">Подписаться</button>
                                <button className="message-btn">Сообщение</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="pagination">
                <button className="prev-btn">← Назад</button>
                <span className="page-info">Страница 1 из 50</span>
                <button className="next-btn">Вперед →</button>
            </div>
        </div>
    );
}
