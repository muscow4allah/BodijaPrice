import React from 'react';
import { Home, Search, ShoppingCart, User, Package } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useCart } from './CartContext';
interface BottomNavigationProps {
    currentScreen: string;
    onNavigate: (screen: string) => void;
}
const BottomNavigation: React.FC<BottomNavigationProps> = ({ currentScreen, onNavigate })=>{
    const { getTotalItems } = useCart();
    const navItems = [
        {
            id: 'home',
            label: 'Home',
            icon: Home
        },
        {
            id: 'search',
            label: 'Search',
            icon: Search
        },
        {
            id: 'cart',
            label: 'Cart',
            icon: ShoppingCart,
            badge: getTotalItems()
        },
        {
            id: 'tracking',
            label: 'Orders',
            icon: Package
        },
        {
            id: 'profile',
            label: 'Profile',
            icon: User
        }
    ];
    return (<div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white border-t border-green-200 shadow-lg" data-spec-id="bottom-navigation">
      <div className="grid grid-cols-5 py-2" data-spec-id="li7yVGRqLWMUGRxA">
        {navItems.map((item)=>{
        const Icon = item.icon;
        const isActive = currentScreen === item.id;
        return (<button key={item.id} onClick={()=>onNavigate(item.id)} className={`flex flex-col items-center justify-center py-2 px-1 relative transition-colors duration-200 ${isActive ? 'text-green-600' : 'text-gray-400 hover:text-green-500'}`} data-spec-id={`nav-${item.id}`}>
              <div className="relative" data-spec-id="RP4zIM5eEx0r8iDB">
                <Icon className={`h-6 w-6 ${isActive ? 'text-green-600' : 'text-gray-400'}`} data-spec-id="MS4TtyU7hs86xiah"/>
                {item.badge && item.badge > 0 && (<Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 min-w-[18px] h-[18px] flex items-center justify-center" data-spec-id="Nbm1NqUJd9mHkrbg">
                    {item.badge > 99 ? '99+' : item.badge}
                  </Badge>)}
              </div>
              <span className={`text-xs mt-1 ${isActive ? 'text-green-600 font-medium' : 'text-gray-400'}`} data-spec-id="x2Wb2tSGAlXI79SZ">
                {item.label}
              </span>
              {isActive && (<div className="absolute bottom-0 w-6 h-0.5 bg-green-600 rounded-full" data-spec-id="kOHo3OAt25tszxp2"></div>)}
            </button>);
    })}
      </div>
    </div>);
};
export default BottomNavigation;
