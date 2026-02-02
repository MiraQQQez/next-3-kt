import React from 'react';
import PropTypes from 'prop-types';

// Универсальный компонент кнопки
function Button({ 
    children, 
    variant = 'primary', 
    size = 'medium', 
    onClick, 
    disabled = false,
    loading = false,
    className = ""
}) {
    const baseClass = 'btn';
    const variantClass = `btn-${variant}`;
    const sizeClass = `btn-${size}`;
    const disabledClass = disabled ? 'btn-disabled' : '';
    const loadingClass = loading ? 'btn-loading' : '';

    const buttonClass = [baseClass, variantClass, sizeClass, disabledClass, loadingClass, className]
        .filter(Boolean)
        .join(' ');

    const handleClick = (e) => {
        if (!disabled && !loading && onClick) {
            onClick(e);
        }
    };

    return (
        <button 
            className={buttonClass}
            onClick={handleClick}
            disabled={disabled || loading}
        >
            {loading && <span className="btn-spinner"></span>}
            {children}
        </button>
    );
}

Button.propTypes = {
    children: PropTypes.node.isRequired,
    variant: PropTypes.oneOf(['primary', 'secondary', 'danger', 'success']),
    size: PropTypes.oneOf(['small', 'medium', 'large']),
    onClick: PropTypes.func,
    disabled: PropTypes.bool,
    loading: PropTypes.bool,
    className: PropTypes.string
};

export default Button;
