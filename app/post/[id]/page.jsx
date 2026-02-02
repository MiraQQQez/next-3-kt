// Массив с постами
const posts = [
    {
        id: '1',
        title: 'post 1',
        desc: 'description for post 1',
        text: 'text1 text1 text1 text1 text1 text1 text1 text1',
    },
    {
        id: '2',
        title: 'post 2',
        desc: 'description for post 2',
        text: 'text2 text2 text2 text2 text2 text2 text2 text2',
    },
    {
        id: '3',
        title: 'post 3',
        desc: 'description for post 3',
        text: 'text3 text3 text3 text3 text3 text3 text3 text3',
    },
];

// Функция для генерации метаданных на основе поста
export async function generateMetadata({ params }) {
    const post = posts.find(p => p.id === params.id);
    
    if (!post) {
        return {
            title: 'Пост не найден',
            description: 'Запрошенный пост не существует',
        };
    }
    
    return {
        title: `${post.title} - Мой супер сайт`,
        description: post.desc,
        keywords: `пост, ${post.title}, блог, статья`,
        openGraph: {
            title: post.title,
            description: post.desc,
            type: 'article',
        },
    };
}

export default function Post({ params }) {
    // Ищем пост по id из параметров URL
    const post = posts.find(p => p.id === params.id);
    
    // Если пост не найден, показываем 404
    if (!post) {
        return (
            <div className="post-not-found">
                <h1>Пост не найден</h1>
                <p>Пост с ID {params.id} не существует.</p>
                <a href="/">Вернуться на главную</a>
            </div>
        );
    }
    
    return (
        <article className="post-page">
            <header className="post-header">
                <h1>{post.title}</h1>
                <p className="post-meta">ID поста: {post.id}</p>
            </header>
            
            <section className="post-content">
                <p className="post-description">{post.desc}</p>
                <div className="post-text">
                    <p>{post.text}</p>
                    <p>Это дополнительный текст для поста {post.id}. Здесь может быть много интересной информации о теме поста. Мы можем добавить сюда абзацы, списки, изображения и другой контент.</p>
                </div>
            </section>
            
            <footer className="post-footer">
                <div className="post-navigation">
                    <a href="/" className="back-link">← Вернуться к списку постов</a>
                </div>
            </footer>
        </article>
    );
}
