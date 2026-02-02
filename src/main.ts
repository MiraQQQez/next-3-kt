// Тип для продукта с описанием
type Product = {
    id: number;
    name: string;
    cost: number;
    desc: string;
};

// Массив продуктов с описанием
const products: Product[] = [
    { id: 1, name: 'prod1', cost: 100, desc: 'desc1' },
    { id: 2, name: 'prod2', cost: 200, desc: 'desc2' },
    { id: 3, name: 'prod3', cost: 300, desc: 'desc3' },
];

// Базовый класс для компонентов
abstract class Component {
    protected container: HTMLElement;
    
    constructor(containerId: string) {
        const element = document.getElementById(containerId);
        if (!element) {
            throw new Error(`Контейнер с id ${containerId} не найден`);
        }
        this.container = element;
    }
    
    abstract render(): void;
}

// Компонент для отображения списка продуктов
class ProductList extends Component {
    private products: Product[];
    private onProductSelect: (product: Product) => void;
    
    constructor(containerId: string, products: Product[], onProductSelect: (product: Product) => void) {
        super(containerId);
        this.products = products;
        this.onProductSelect = onProductSelect;
    }
    
    render(): void {
        // Очищаем контейнер
        this.container.innerHTML = '';
        
        // Создаем заголовок
        const title = document.createElement('h2');
        title.textContent = 'Список продуктов';
        this.container.appendChild(title);
        
        // Создаем список
        const ul = document.createElement('ul');
        ul.classList.add('product-list');
        
        // Добавляем каждый продукт в список
        this.products.forEach(product => {
            const li = document.createElement('li');
            li.classList.add('product-item');
            li.innerHTML = `
                <span class="product-name">${product.name}</span>
                <span class="product-cost">${product.cost} руб.</span>
            `;
            
            // Добавляем обработчик клика
            li.addEventListener('click', () => {
                // Убираем выделение с других элементов
                document.querySelectorAll('.product-item').forEach(item => {
                    item.classList.remove('selected');
                });
                // Выделяем текущий элемент
                li.classList.add('selected');
                // Вызываем callback
                this.onProductSelect(product);
            });
            
            ul.appendChild(li);
        });
        
        this.container.appendChild(ul);
    }
}

// Компонент для отображения подробной информации о продукте
class ProductDetail extends Component {
    private product: Product | null = null;
    
    constructor(containerId: string) {
        super(containerId);
    }
    
    // Метод для установки продукта
    setProduct(product: Product): void {
        this.product = product;
        this.render();
    }
    
    render(): void {
        // Очищаем контейнер
        this.container.innerHTML = '';
        
        // Создаем заголовок
        const title = document.createElement('h2');
        title.textContent = 'Подробная информация';
        this.container.appendChild(title);
        
        if (!this.product) {
            const placeholder = document.createElement('p');
            placeholder.classList.add('placeholder');
            placeholder.textContent = 'Выберите продукт из списка';
            this.container.appendChild(placeholder);
            return;
        }
        
        // Создаем карточку с информацией
        const card = document.createElement('div');
        card.classList.add('product-detail-card');
        card.innerHTML = `
            <div class="detail-row">
                <span class="detail-label">ID:</span>
                <span class="detail-value">${this.product.id}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Название:</span>
                <span class="detail-value">${this.product.name}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Цена:</span>
                <span class="detail-value">${this.product.cost} руб.</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Описание:</span>
                <span class="detail-value">${this.product.desc}</span>
            </div>
        `;
        
        this.container.appendChild(card);
    }
}

// Инициализация компонентов
document.addEventListener('DOMContentLoaded', () => {
    // Создаем компонент деталей
    const productDetail = new ProductDetail('product-detail-container');
    
    // Создаем компонент списка и передаем callback для выбора продукта
    const productList = new ProductList(
        'product-list-container',
        products,
        (selectedProduct) => {
            productDetail.setProduct(selectedProduct);
        }
    );
    
    // Рендерим компоненты
    productList.render();
    productDetail.render();
});
