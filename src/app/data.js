// Файл с данными для импорта
export const products = [
    {
        id: 1,
        name: 'Продукт 1',
        price: 100,
        description: 'Описание первого продукта'
    },
    {
        id: 2,
        name: 'Продукт 2',
        price: 200,
        description: 'Описание второго продукта'
    },
    {
        id: 3,
        name: 'Продукт 3',
        price: 300,
        description: 'Описание третьего продукта'
    }
];

export const userData = {
    name: 'Иван',
    age: 25,
    email: 'ivan@example.com'
};

// Экспорт по умолчанию
export default {
    products,
    userData
};
