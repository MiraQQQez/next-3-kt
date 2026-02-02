// Метаданные для страницы Contacts
export const metadata = {
    title: 'Контакты - Мой супер сайт',
    description: 'Свяжитесь с нами по телефону, email или через форму обратной связи. Мы всегда на связи!',
    keywords: 'контакты, связь, телефон, email, адрес, форма обратной связи'
};

export default function ContactsPage() {
    return (
        <div className="contacts-page">
            <h1>Наши контакты</h1>
            
            <p className="contacts-intro">
                Мы всегда рады помочь вам. Свяжитесь с нами удобным способом!
            </p>
            
            <div className="contacts-grid">
                <section className="contact-info">
                    <h2>Контактная информация</h2>
                    
                    <div className="contact-item">
                        <h3>📞 Телефон</h3>
                        <p>+7 (495) 123-45-67</p>
                        <p>Пн-Пт: 9:00 - 18:00</p>
                    </div>
                    
                    <div className="contact-item">
                        <h3>📧 Email</h3>
                        <p>info@mysupersite.ru</p>
                        <p>support@mysupersite.ru</p>
                    </div>
                    
                    <div className="contact-item">
                        <h3>📍 Адрес</h3>
                        <p>г. Москва, ул. Примерная, д. 123</p>
                        <p>Бизнес-центр "Технопарк", офис 456</p>
                    </div>
                    
                    <div className="contact-item">
                        <h3>💬 Социальные сети</h3>
                        <p>Telegram: @mysupersite</p>
                        <p>WhatsApp: +7 (495) 123-45-67</p>
                    </div>
                </section>
                
                <section className="contact-form">
                    <h2>Форма обратной связи</h2>
                    <form>
                        <div className="form-group">
                            <label htmlFor="name">Ваше имя</label>
                            <input type="text" id="name" name="name" required />
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" name="email" required />
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="subject">Тема сообщения</label>
                            <input type="text" id="subject" name="subject" />
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="message">Сообщение</label>
                            <textarea id="message" name="message" rows="5" required></textarea>
                        </div>
                        
                        <button type="submit">Отправить сообщение</button>
                    </form>
                </section>
            </div>
            
            <section className="map-section">
                <h2>Как нас найти</h2>
                <div className="map-placeholder">
                    <p>🗺️ Карта проезда</p>
                    <p>Ближайшее метро: "Технопарк" (5 минут пешком)</p>
                </div>
            </section>
        </div>
    );
}
