import React from 'react';
import PropTypes from 'prop-types';

// Компонент карточки продукта
function ProductCard({ product, onAddToCart }) {
    const handleAddClick = () => {
        if (onAddToCart) {
            onAddToCart(product);
        }
    };

    return (
        <div className="product-card">
            <div className="product-header">
                <h3 className="product-title">{product.name}</h3>
                <span className="product-price">{product.price} руб.</span>
            </div>
            <p className="product-description">{product.description}</p>
            <button 
                className="add-to-cart-btn"
                onClick={handleAddClick}
            >
                Добавить в корзину
            </button>
        </div>
    );
}

// PropTypes для проверки типов
ProductCard.propTypes = {
    product: PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
        description: PropTypes.string.isRequired
    }).isRequired,
    onAddToCart: PropTypes.func
};

export default ProductCard;
