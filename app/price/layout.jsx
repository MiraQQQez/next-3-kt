import SidebarLayout from '../components/SidebarLayout';
import { PriceLeftSidebar, PriceRightSidebar } from '../components/CustomSidebars';

// Layout только для страницы цен с кастомными сайдбарами
export default function PriceLayout({ children }) {
    return (
        <SidebarLayout 
            leftSidebar={<PriceLeftSidebar />}
            rightSidebar={<PriceRightSidebar />}
        >
            {children}
        </SidebarLayout>
    );
}
