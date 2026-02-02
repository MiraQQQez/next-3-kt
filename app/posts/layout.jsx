import SidebarLayout from '../components/SidebarLayout';
import { BlogLeftSidebar, BlogRightSidebar } from '../components/CustomSidebars';

// Уникальный макет для раздела постов
export default function PostsLayout({ children }) {
    return (
        <div className="posts-layout">
            {/* Хедер раздела */}
            <div className="section-header">
                <div className="section-breadcrumb">
                    <a href="/">Главная</a> / <span>Блог</span>
                </div>
                <h1 className="section-title">📝 Блог</h1>
                <p className="section-description">
                    Статьи, туториалы и новости из мира веб-разработки и дизайна.
                </p>
            </div>
            
            {/* Используем SidebarLayout с кастомными сайдбарами */}
            <SidebarLayout 
                leftSidebar={<BlogLeftSidebar />}
                rightSidebar={<BlogRightSidebar />}
            >
                {/* Панель действий для блога */}
                <div className="blog-actions">
                    <div className="blog-stats">
                        <span>📊 1,234 статей</span>
                        <span>👁️ 45,678 просмотров</span>
                        <span>💬 1,234 комментариев</span>
                    </div>
                    <div className="blog-controls">
                        <select className="sort-select">
                            <option>Сортировка: Новые</option>
                            <option>Сортировка: Популярные</option>
                            <option>Сортировка: Обсуждаемые</option>
                        </select>
                        <button className="write-post-btn">✍️ Написать статью</button>
                    </div>
                </div>
                
                {/* Основной контент страницы */}
                <div className="posts-content">
                    {children}
                </div>
            </SidebarLayout>
        </div>
    );
}
