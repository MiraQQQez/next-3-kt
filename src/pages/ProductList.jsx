import React from 'react';
import Product from '@/components/Product.jsx';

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

// Страница со списком продуктов
function ProductList() {
    return (
        <div className="product-list-page">
            <h1>Список продуктов</h1>
            
            <div className="products-container">
                {/* Выводим продукты в цикле через компонент Product */}
                {prods.map((product) => (
                    <Product 
                        key={product.id}
                        name={product.name}
                        cost={product.cost}
                    />
                ))}
            </div>
        </div>
    );
}

export default ProductList;
