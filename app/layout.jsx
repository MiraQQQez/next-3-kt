import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';
import SidebarLayout from './components/SidebarLayout';

export const metadata = {
	title: 'Мой супер сайт',
	description: 'Это лучшее описание сайта для поисковых систем и пользователей.',
};

export default function RootLayout({ children }) {
	return (
		<html lang="ru">
			<body>
				<div className="site-wrapper">
					<Header />
					
					{/* Используем SidebarLayout с сайдбарами по умолчанию */}
					<SidebarLayout>
						{children}
					</SidebarLayout>
					
					<Footer />
				</div>
			</body>
		</html>
	);
}
