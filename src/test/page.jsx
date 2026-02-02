import React, { useState } from 'react';
// Импорт данных от корня проекта
import { products, userData } from '@/app/data.js';
// Импорт дочерних компонентов
import UserInfo from '@/components/UserInfo.jsx';
import ProductCard from '@/components/ProductCard.jsx';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import Button from '@/components/Button.jsx';

function Test() {
    const [loading, setLoading] = useState(false);
    const [cartItems, setCartItems] = useState([]);

    const handleAddToCart = (product) => {
        setLoading(true);
        // Имитация добавления в корзину
        setTimeout(() => {
            setCartItems([...cartItems, product.name]);
            setLoading(false);
            alert(`${product.name} добавлен в корзину!`);
        }, 1000);
    };

    const handleClearCart = () => {
        setCartItems([]);
        alert('Корзина очищена!');
    };

    return (
        <div className="test-component">
            <h1>Компонент Test с дочерними компонентами</h1>
            
            {/* Используем компонент UserInfo */}
            <section>
                <h2>Информация о пользователе:</h2>
                <UserInfo user={userData} />
            </section>
            
            {/* Используем компоненты Button и LoadingSpinner */}
            <section>
                <h2>Управление корзиной:</h2>
                <div className="cart-controls">
                    <Button 
                        variant="danger" 
                        onClick={handleClearCart}
                        disabled={cartItems.length === 0}
                    >
                        Очистить корзину ({cartItems.length})
                    </Button>
                    {loading && <LoadingSpinner size="small" message="Добавление..." />}
                </div>
            </section>
            
            {/* Используем компонент ProductCard для каждого продукта */}
            <section>
                <h2>Каталог продуктов:</h2>
                <div className="products-grid">
                    {products.map(product => (
                        <ProductCard 
                            key={product.id}
                            product={product}
                            onAddToCart={handleAddToCart}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Test;
