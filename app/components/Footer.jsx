export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>О компании</h3>
                    <p>Мы создаем качественные решения для вашего бизнеса с 2020 года.</p>
                </div>
                
                <div className="footer-section">
                    <h3>Быстрые ссылки</h3>
                    <ul>
                        <li><a href="/about">О нас</a></li>
                        <li><a href="/price">Цены</a></li>
                        <li><a href="/contacts">Контакты</a></li>
                        <li><a href="/posts">Блог</a></li>
                    </ul>
                </div>
                
                <div className="footer-section">
                    <h3>Контакты</h3>
                    <p>📞 +7 (495) 123-45-67</p>
                    <p>📧 info@mysupersite.ru</p>
                    <p>📍 Москва, ул. Примерная, д. 123</p>
                </div>
                
                <div className="footer-section">
                    <h3>Социальные сети</h3>
                    <div className="social-links">
                        <a href="#" title="Facebook">📘</a>
                        <a href="#" title="Twitter">🐦</a>
                        <a href="#" title="LinkedIn">💼</a>
                        <a href="#" title="Telegram">✈️</a>
                    </div>
                </div>
            </div>
            
            <div className="footer-bottom">
                <p>&copy; 2024 Мой супер сайт. Все права защищены.</p>
            </div>
        </footer>
    );
}
