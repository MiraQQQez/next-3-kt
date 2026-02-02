export default function RightSidebar() {
    return (
        <aside className="right-sidebar">
            <div className="sidebar-section">
                <h3>Последние посты</h3>
                <ul className="recent-posts">
                    <li>
                        <a href="/post/1">post 1</a>
                        <span className="post-date">01.12.2023</span>
                    </li>
                    <li>
                        <a href="/post/2">post 2</a>
                        <span className="post-date">15.11.2023</span>
                    </li>
                    <li>
                        <a href="/post/3">post 3</a>
                        <span className="post-date">01.11.2023</span>
                    </li>
                </ul>
            </div>
            
            <div className="sidebar-section">
                <h3>Популярные теги</h3>
                <div className="tag-cloud">
                    <a href="#" className="tag">React</a>
                    <a href="#" className="tag">Next.js</a>
                    <a href="#" className="tag">TypeScript</a>
                    <a href="#" className="tag">Node.js</a>
                    <a href="#" className="tag">JavaScript</a>
                    <a href="#" className="tag">CSS</a>
                    <a href="#" className="tag">HTML</a>
                    <a href="#" className="tag">Web</a>
                </div>
            </div>
            
            <div className="sidebar-section">
                <h3>Подписка на новости</h3>
                <form className="subscribe-form">
                    <input 
                        type="email" 
                        placeholder="Ваш email" 
                        required
                    />
                    <button type="submit">Подписаться</button>
                </form>
                <p className="subscribe-note">
                    Получайте самые свежие новости на почту
                </p>
            </div>
            
            <div className="sidebar-section">
                <h3>Реклама</h3>
                <div className="ad-banner">
                    <p>Место для рекламы</p>
                    <p>300x250</p>
                </div>
            </div>
        </aside>
    );
}
