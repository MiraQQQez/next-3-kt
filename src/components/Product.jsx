import React from 'react';
import PropTypes from 'prop-types';

// Дочерний компонент для отображения одного продукта
function Product({ name, cost }) {
    return (
        <div className="product">
            <h3 className="product-name">{name}</h3>
            <p className="product-cost">Цена: {cost} руб.</p>
        </div>
    );
}

// Проверка типов пропсов
Product.propTypes = {
    name: PropTypes.string.isRequired,
    cost: PropTypes.number.isRequired
};

export default Product;
