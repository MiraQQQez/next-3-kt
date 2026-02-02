import React, { useState } from 'react';
// Импорт данных от корня проекта (работает из любой вложенности!)
import { products, userData } from '@/app/data.js';
// Импорт дочерних компонентов
import UserInfo from '@/components/UserInfo.jsx';
import ProductCard from '@/components/ProductCard.jsx';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import Button from '@/components/Button.jsx';

function SubPage() {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showFullUserInfo, setShowFullUserInfo] = useState(false);

    const handleProductSelect = (product) => {
        setSelectedProduct(product);
    };

    const handleToggleUserInfo = () => {
        setShowFullUserInfo(!showFullUserInfo);
    };

    return (
        <div className="sub-page-component">
            <h1>Компонент SubPage (из вложенной папки)</h1>
            
            <div className="info-box">
                <p>✅ Импорт от корня проекта работает даже из вложенной папки!</p>
                <p>Путь к файлу: /src/test/sub/page.jsx</p>
            </div>
            
            {/* Используем UserInfo с переключением отображения email */}
            <section>
                <h2>Информация о пользователе:</h2>
                <UserInfo 
                    user={userData} 
                    showEmail={showFullUserInfo}
                    className="user-card"
                />
                <Button 
                    variant="secondary" 
                    size="small"
                    onClick={handleToggleUserInfo}
                >
                    {showFullUserInfo ? 'Скрыть' : 'Показать'} email
                </Button>
            </section>
            
            {/* Используем ProductCard с обработкой выбора */}
            <section>
                <h2>Выберите продукт:</h2>
                <div className="products-grid">
                    {products.map(product => (
                        <ProductCard 
                            key={product.id}
                            product={product}
                            onAddToCart={handleProductSelect}
                        />
                    ))}
                </div>
                
                {selectedProduct && (
                    <div className="selected-product-info">
                        <h3>Выбран продукт: {selectedProduct.name}</h3>
                        <LoadingSpinner size="small" message="Обработка выбора..." />
                    </div>
                )}
            </section>
        </div>
    );
}

export default SubPage;
