
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, SiteSettings } from '../types';

interface AppContextType {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  settings: SiteSettings;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  placeOrder: (customer: { name: string; city: string; phone: string }) => void;
  updateSettings: (newSettings: SiteSettings) => void;
  deleteProduct: (id: string) => void;
  addProduct: (product: Product) => void;
}

const defaultProducts: Product[] = [
  { id: '1', name: 'iPhone 15 Pro Max', price: 14500, category: 'electronics', image: 'https://picsum.photos/seed/iphone/400/400', description: 'أحدث هاتف من شركة آبل مع معالج A17 Pro الجبار.', stock: 15 },
  { id: '2', name: 'خلاط كهربائي ذكي', price: 1200, category: 'home', image: 'https://picsum.photos/seed/blender/400/400', description: 'خلاط متعدد الوظائف لتحضير أشهى العصائر والوجبات.', stock: 30 },
  { id: '3', name: 'Tesla Model 3', price: 450000, category: 'cars', image: 'https://picsum.photos/seed/tesla/400/400', description: 'سيارة كهربائية متطورة بأداء استثنائي وتقنيات قيادة ذاتية.', stock: 2 },
  { id: '4', name: 'Samsung 4K Smart TV', price: 6500, category: 'electronics', image: 'https://picsum.photos/seed/tv/400/400', description: 'تجربة مشاهدة سينمائية مذهلة بدقة 4K.', stock: 10 },
  { id: '5', name: 'طقم أواني فاخر', price: 2400, category: 'home', image: 'https://picsum.photos/seed/pans/400/400', description: 'طقم متكامل من الأواني غير القابلة للالتصاق.', stock: 20 },
  { id: '6', name: 'BMW X5 2024', price: 850000, category: 'cars', image: 'https://picsum.photos/seed/bmw/400/400', description: 'الفخامة والأداء في سيارة دفع رباعي واحدة.', stock: 3 },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(defaultProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [settings, setSettings] = useState<SiteSettings>({
    fbPixel: '',
    googlePixel: '',
    tiktokPixel: '',
    googleSheetsUrl: '',
    domain: 'myshop.ma',
    nameServer: 'ns1.hosting.com',
    customScripts: ''
  });

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => setCart([]);

  const placeOrder = (customer: { name: string; city: string; phone: string }) => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      customerName: customer.name,
      city: customer.city,
      phone: customer.phone,
      items: [...cart],
      total,
      status: 'pending',
      date: new Date().toLocaleDateString('ar-MA')
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    
    // Simulate Google Sheets Sync
    if (settings.googleSheetsUrl) {
      console.log('Syncing order to Google Sheets:', newOrder);
    }
  };

  const updateSettings = (newSettings: SiteSettings) => setSettings(newSettings);
  
  const deleteProduct = (id: string) => setProducts(prev => prev.filter(p => p.id !== id));
  
  const addProduct = (product: Product) => setProducts(prev => [product, ...prev]);

  return (
    <AppContext.Provider value={{
      products, cart, orders, settings,
      addToCart, removeFromCart, clearCart, placeOrder, updateSettings,
      deleteProduct, addProduct
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
