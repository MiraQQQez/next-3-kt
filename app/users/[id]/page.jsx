// Массив пользователей (в реальном приложении будет из API/БД)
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
        bio: 'Главный администратор сайта. Отвечаю за работу и развитие сообщества.',
        location: 'Москва, Россия',
        website: 'https://example.com',
        skills: ['React', 'Node.js', 'System Administration'],
        social: {
            twitter: '@admin',
            github: 'admin',
            linkedin: 'admin'
        }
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
        bio: 'Full-stack разработчик. Люблю React и Node.js. Создаю открытые проекты.',
        location: 'Санкт-Петербург, Россия',
        website: 'https://johndoe.dev',
        skills: ['JavaScript', 'TypeScript', 'React', 'Vue', 'Python'],
        social: {
            twitter: '@johndoe',
            github: 'johndoe',
            linkedin: 'johndoe'
        }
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
        bio: 'UI/UX дизайнер с 5-летним опытом. Создаю красивые и удобные интерфейсы.',
        location: 'Киев, Украина',
        website: 'https://janesmith.design',
        skills: ['UI Design', 'UX Research', 'Figma', 'Adobe XD', 'Prototyping'],
        social: {
            twitter: '@janesmith',
            github: 'janesmith',
            linkedin: 'janesmith'
        }
    }
];

// Генерация метаданных для профиля пользователя
export async function generateMetadata({ params }) {
    const user = users.find(u => u.id === params.id);
    
    if (!user) {
        return {
            title: 'Пользователь не найден',
            description: 'Запрошенный пользователь не существует'
        };
    }
    
    return {
        title: `${user.name} (@${user.username}) - Мой супер сайт`,
        description: `Профиль пользователя ${user.name}. ${user.bio}`,
        keywords: `${user.username}, ${user.name}, профиль, пользователь`
    };
}

export default function UserProfile({ params }) {
    const user = users.find(u => u.id === params.id);
    
    if (!user) {
        return (
            <div className="user-not-found">
                <h1>Пользователь не найден</h1>
                <p>Пользователь с ID {params.id} не существует.</p>
                <a href="/users">← К списку пользователей</a>
            </div>
        );
    }
    
    return (
        <div className="user-profile">
            {/* Профиль пользователя */}
            <div className="profile-header">
                <div className="profile-avatar">
                    <span className="avatar-emoji">{user.avatar}</span>
                    {user.verified && <span className="verified-badge">✓</span>}
                    <span className={`status-indicator ${user.status}`}></span>
                </div>
                
                <div className="profile-info">
                    <h1>{user.name}</h1>
                    <p className="username">@{user.username}</p>
                    <p className="user-bio">{user.bio}</p>
                    
                    <div className="profile-meta">
                        <span className="location">📍 {user.location}</span>
                        <span className="joined">📅 Присоединился {new Date(user.joined).toLocaleDateString('ru-RU')}</span>
                        {user.website && (
                            <span className="website">🌐 <a href={user.website} target="_blank" rel="noopener noreferrer">{user.website}</a></span>
                        )}
                    </div>
                    
                    <div className="profile-stats">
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
                    
                    <div className="profile-actions">
                        <button className="follow-btn">Подписаться</button>
                        <button className="message-btn">Сообщение</button>
                        <button className="share-btn">Поделиться</button>
                    </div>
                </div>
            </div>
            
            {/* Вкладки профиля */}
            <div className="profile-tabs">
                <button className="tab active">📝 Посты</button>
                <button className="tab">💬 Комментарии</button>
                <button className="tab">❤️ Понравилось</button>
                <button className="tab">📚 Закладки</button>
            </div>
            
            {/* Контент профиля */}
            <div className="profile-content">
                <div className="skills-section">
                    <h3>🛠️ Навыки</h3>
                    <div className="skills-tags">
                        {user.skills.map((skill, index) => (
                            <span key={index} className="skill-tag">{skill}</span>
                        ))}
                    </div>
                </div>
                
                <div className="social-section">
                    <h3>🌐 Социальные сети</h3>
                    <div className="social-links">
                        {user.social.twitter && (
                            <a href={`https://twitter.com/${user.social.twitter}`} target="_blank" rel="noopener noreferrer">
                                🐦 @{user.social.twitter}
                            </a>
                        )}
                        {user.social.github && (
                            <a href={`https://github.com/${user.social.github}`} target="_blank" rel="noopener noreferrer">
                                💻 {user.social.github}
                            </a>
                        )}
                        {user.social.linkedin && (
                            <a href={`https://linkedin.com/in/${user.social.linkedin}`} target="_blank" rel="noopener noreferrer">
                                💼 {user.social.linkedin}
                            </a>
                        )}
                    </div>
                </div>
                
                <div className="recent-posts">
                    <h3>📝 Последние посты</h3>
                    <div className="posts-preview">
                        <div className="post-preview">
                            <h4><a href={`/post/1`}>Как начать работать с React</a></h4>
                            <p>Подробное руководство для начинающих...</p>
                            <span className="post-date">2 дня назад</span>
                        </div>
                        <div className="post-preview">
                            <h4><a href={`/post/2`}>TypeScript лучшие практики</a></h4>
                            <p>Советы по использованию TypeScript...</p>
                            <span className="post-date">Неделю назад</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
