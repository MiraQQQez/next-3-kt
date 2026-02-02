import React from 'react';
import PropTypes from 'prop-types';

// Компонент индикатора загрузки
function LoadingSpinner({ size = 'medium', message = 'Загрузка...', fullScreen = false }) {
    const sizeClass = size === 'small' ? 'spinner-small' : 
                     size === 'large' ? 'spinner-large' : 
                     'spinner-medium';

    const containerClass = fullScreen ? 'spinner-container-fullscreen' : 'spinner-container';

    return (
        <div className={containerClass}>
            <div className={`spinner ${sizeClass}`}>
                <div className="spinner-circle"></div>
                <div className="spinner-circle"></div>
                <div className="spinner-circle"></div>
            </div>
            {message && <p className="spinner-message">{message}</p>}
        </div>
    );
}

LoadingSpinner.propTypes = {
    size: PropTypes.oneOf(['small', 'medium', 'large']),
    message: PropTypes.string,
    fullScreen: PropTypes.bool
};

export default LoadingSpinner;
