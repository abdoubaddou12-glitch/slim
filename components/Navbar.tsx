
import React from 'react';
import { ShoppingCart, User, Search, Menu, Home, Smartphone, Car, Package } from 'lucide-react';
import { useApp } from '../store/AppContext.tsx';

interface NavbarProps {
  onNavigate: (view: 'home' | 'cart' | 'admin') => void;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeCategory, setActiveCategory }) => {
  const { cart } = useApp();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="bg-emerald-600 text-white p-2 rounded-lg ml-3">
              <Package size={24} />
            </div>
            <span className="text-xl font-extrabold text-gray-900 tracking-tight">متجر النخبة</span>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input 
                type="text" 
                placeholder="ابحث عن منتج..." 
                className="w-full bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-emerald-500 rounded-full py-2 px-10 text-sm transition-all"
              />
              <Search className="absolute right-3 top-2.5 text-gray-400" size={18} />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-reverse space-x-4">
            <button 
              onClick={() => onNavigate('admin')}
              className="hidden md:flex items-center text-gray-600 hover:text-emerald-600 font-medium"
            >
              <User size={20} className="ml-1" />
              <span>لوحة التحكم</span>
            </button>
            
            <button 
              onClick={() => onNavigate('cart')}
              className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -left-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            <button className="md:hidden p-2">
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center space-x-reverse space-x-8 h-12 overflow-x-auto no-scrollbar border-t md:border-none">
          <button 
            onClick={() => setActiveCategory('all')}
            className={`whitespace-nowrap flex items-center h-full px-2 border-b-2 transition-all ${activeCategory === 'all' ? 'border-emerald-600 text-emerald-600 font-bold' : 'border-transparent text-gray-500 hover:text-emerald-600'}`}
          >
            <Home size={16} className="ml-2" />
            <span>الكل</span>
          </button>
          <button 
            onClick={() => setActiveCategory('electronics')}
            className={`whitespace-nowrap flex items-center h-full px-2 border-b-2 transition-all ${activeCategory === 'electronics' ? 'border-emerald-600 text-emerald-600 font-bold' : 'border-transparent text-gray-500 hover:text-emerald-600'}`}
          >
            <Smartphone size={16} className="ml-2" />
            <span>إلكترونيات</span>
          </button>
          <button 
            onClick={() => setActiveCategory('home')}
            className={`whitespace-nowrap flex items-center h-full px-2 border-b-2 transition-all ${activeCategory === 'home' ? 'border-emerald-600 text-emerald-600 font-bold' : 'border-transparent text-gray-500 hover:text-emerald-600'}`}
          >
            <Home size={16} className="ml-2" />
            <span>منتجات منزلية</span>
          </button>
          <button 
            onClick={() => setActiveCategory('cars')}
            className={`whitespace-nowrap flex items-center h-full px-2 border-b-2 transition-all ${activeCategory === 'cars' ? 'border-emerald-600 text-emerald-600 font-bold' : 'border-transparent text-gray-500 hover:text-emerald-600'}`}
          >
            <Car size={16} className="ml-2" />
            <span>سيارات</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
