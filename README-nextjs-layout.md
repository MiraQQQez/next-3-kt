# Next.js Layout (Макет сайта)

## Структура файлов:
```
app/
  layout.jsx    # Корневой макет сайта
  page.jsx      # Главная страница
```

## Файл layout.jsx - минимальный макет:

```jsx
export const metadata = {
	title: 'Test site',
	description: 'This is my page description.',
};

export default function RootLayout({children}) {
	return (
		<html lang="en">
			<body>
				{children}
			</body>
		</html>
	);
}
```

## Что делает этот код:

### 1. metadata
- Определяет мета-данные по умолчанию для всего сайта
- `title` - заголовок сайта
- `description` - мета-описание для SEO

### 2. RootLayout
- Корневой компонент-обертка для всех страниц
- `children` - контент конкретной страницы
- Обязательная структура `<html>` и `<body>`

## Как это работает в Next.js:

1. **Автоматическое применение**: layout.jsx применяется ко всем страницам в папке app
2. **Наследование**: Дочерние страницы могут переопределять metadata
3. **Server Component**: По умолчанию выполняется на сервере

## Пример иерархии:
```
app/
  layout.jsx     # Корневой макет
  page.jsx       # Главная -> использует layout.jsx
  about/
    page.jsx     # О нас -> тоже использует layout.jsx
```

## Преимущества:
- ✅ Единый макет для всего сайта
- ✅ SEO мета-данные по умолчанию
- ✅ Минимальный и понятный код
- ✅ Автоматическая обертка контента
