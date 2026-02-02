import React from 'react';
import PropTypes from 'prop-types';

// Компонент для отображения информации о пользователе
function UserInfo({ user, showEmail = true, className = "" }) {
    return (
        <div className={`user-info ${className}`}>
            <div className="user-avatar">
                <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                    alt="Аватар"
                    width="80"
                    height="80"
                />
            </div>
            <div className="user-details">
                <h2 className="user-name">{user.name}</h2>
                <p className="user-age">Возраст: {user.age} лет</p>
                {showEmail && (
                    <p className="user-email">
                        <span className="email-icon">📧</span>
                        {user.email}
                    </p>
                )}
            </div>
        </div>
    );
}

UserInfo.propTypes = {
    user: PropTypes.shape({
        name: PropTypes.string.isRequired,
        age: PropTypes.number.isRequired,
        email: PropTypes.string.isRequired
    }).isRequired,
    showEmail: PropTypes.bool,
    className: PropTypes.string
};

export default UserInfo;
