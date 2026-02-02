import React from 'react';
import Product from '@/components/Product.jsx';

// Пример использования компонента Product
function ProductExample() {
    // Массив продуктов
    const prods = [
        {
            id: 1,
            name: 'prod1',
            cost: 100,
        },
        {
            id: 2,
            name: 'prod2',
            cost: 200,
        },
        {
            id: 3,
            name: 'prod3',
            cost: 300,
        },
    ];

    return (
        <div className="product-example">
            <h2>Пример вывода продуктов через компонент Product</h2>
            
            <div className="products-grid">
                {/* Выводим каждый продукт через дочерний компонент */}
                {prods.map((product) => (
                    <Product 
                        key={product.id} // Важно: key для списка в React
                        name={product.name} // Передаем название как пропс
                        cost={product.cost} // Передаем цену как пропс
                    />
                ))}
            </div>

            <div className="explanation">
                <h3>Как это работает:</h3>
                <ul>
                    <li>Компонент Product получает пропсы name и cost</li>
                    <li>В цикле map() создаем экземпляр Product для каждого элемента</li>
                    <li>key={product.id} нужен для оптимизации рендеринга</li>
                    <li>Каждый продукт независим и переиспользуем</li>
                </ul>
            </div>
        </div>
    );
}

export default ProductExample;
