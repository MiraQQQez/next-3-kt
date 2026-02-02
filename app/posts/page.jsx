// Массив с постами (можно вынести в отдельный файл)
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

// Метаданные для страницы со списком постов
export const metadata = {
    title: 'Все посты - Мой супер сайт',
    description: 'Список всех постов нашего блога. Читайте интересные статьи.',
    keywords: 'блог, посты, статьи, новости'
};

export default function PostsList() {
    return (
        <div className="posts-list-page">
            <h1>Список всех постов</h1>
            
            <div className="posts-grid">
                {posts.map((post) => (
                    <article key={post.id} className="post-card">
                        <h2>
                            <a href={`/post/${post.id}`}>{post.title}</a>
                        </h2>
                        <p className="post-desc">{post.desc}</p>
                        <a href={`/post/${post.id}`} className="read-more">
                            Читать далее →
                        </a>
                    </article>
                ))}
            </div>
        </div>
    );
}
