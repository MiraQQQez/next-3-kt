// Метаданные для страницы Price
export const metadata = {
    title: 'Цены и тарифы - Мой супер сайт',
    description: 'Познакомьтесь с нашими ценами и выберите подходящий тариф. Гибкие условия для любых задач.',
    keywords: 'цены, тарифы, стоимость, планы, услуги'
};

export default function PricePage() {
    return (
        <div className="price-page">
            <h1>Наши цены и тарифы</h1>
            
            <p className="price-intro">
                Мы предлагаем гибкие тарифные планы, которые подойдут как для небольших проектов,
                так и для крупных корпоративных решений.
            </p>
            
            <div className="price-plans">
                <div className="price-card">
                    <h3>Старт</h3>
                    <div className="price-value">1 000 ₽/мес</div>
                    <ul>
                        <li>До 10 проектов</li>
                        <li>Базовая поддержка</li>
                        <li>5 ГБ хранилища</li>
                        <li>Статистика</li>
                    </ul>
                    <button>Выбрать план</button>
                </div>
                
                <div className="price-card popular">
                    <span className="badge">Популярный</span>
                    <h3>Профессионал</h3>
                    <div className="price-value">5 000 ₽/мес</div>
                    <ul>
                        <li>До 100 проектов</li>
                        <li>Приоритетная поддержка</li>
                        <li>50 ГБ хранилища</li>
                        <li>Расширенная статистика</li>
                        <li>API доступ</li>
                    </ul>
                    <button>Выбрать план</button>
                </div>
                
                <div className="price-card">
                    <h3>Корпоративный</h3>
                    <div className="price-value">По запросу</div>
                    <ul>
                        <li>Безлимитные проекты</li>
                        <li>Выделенный менеджер</li>
                        <li>Неограниченное хранилище</li>
                        <li>Кастомные функции</li>
                        <li>SLA гарантии</li>
                    </ul>
                    <button>Связаться с нами</button>
                </div>
            </div>
            
            <section className="price-info">
                <h2>Дополнительная информация</h2>
                <p>
                    Все тарифы включают бесплатный пробный период 14 дней. Вы можете изменить или отменить
                    подписку в любой момент. Для корпоративных клиентов мы готовы разработать индивидуальные
                    условия под ваши задачи.
                </p>
            </section>
        </div>
    );
}
