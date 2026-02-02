import LeftSidebar from './LeftSidebar';
import RightSidebar from './RightSidebar';

export default function SidebarLayout({ 
    children, 
    leftSidebar = <LeftSidebar />, 
    rightSidebar = <RightSidebar /> 
}) {
    return (
        <div className="main-container">
            {/* Левый сайдбар - можно переопределить через пропс */}
            <div className="left-sidebar-slot">
                {leftSidebar}
            </div>
            
            {/* Основной контент */}
            <main className="main-content">
                {children}
            </main>
            
            {/* Правый сайдбар - можно переопределить через пропс */}
            <div className="right-sidebar-slot">
                {rightSidebar}
            </div>
        </div>
    );
}
