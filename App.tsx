
import React, { useState } from 'react';
import { AppProvider } from './store/AppContext';
import Navbar from './components/Navbar';
import Storefront from './pages/Storefront';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import AdminDashboard from './pages/AdminDashboard';
// Fix: Import Facebook and Smartphone icons to resolve "Cannot find name" errors on lines 70 and 71
import { CheckCircle, Facebook, Smartphone } from 'lucide-react';

const AppContent: React.FC = () => {
  const [view, setView] = useState<'home' | 'cart' | 'checkout' | 'admin' | 'success'>('home');
  const [activeCategory, setActiveCategory] = useState('all');

  const renderView = () => {
    switch (view) {
      case 'home':
        return <Storefront category={activeCategory} />;
      case 'cart':
        return <Cart onCheckout={() => setView('checkout')} onBack={() => setView('home')} />;
      case 'checkout':
        return <Checkout onSuccess={() => setView('success')} />;
      case 'admin':
        return <AdminDashboard />;
      case 'success':
        return (
          <div className="container mx-auto px-4 py-24 text-center">
            <div className="bg-emerald-100 inline-block p-10 rounded-full mb-8">
              <CheckCircle size={100} className="text-emerald-600" />
            </div>
            <h1 className="text-4xl font-black text-gray-900 mb-6">تم استلام طلبك بنجاح!</h1>
            <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">شكراً لثقتك بنا. سيتصل بك فريقنا قريباً لتأكيد المعلومات وبدء عملية الشحن.</p>
            <button 
              onClick={() => setView('home')}
              className="bg-emerald-600 text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-emerald-700 shadow-xl transition-all"
            >
              متابعة التسوق
            </button>
          </div>
        );
      default:
        return <Storefront category={activeCategory} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {view !== 'admin' && (
        <Navbar 
          onNavigate={(v) => {
            setView(v);
            if (v === 'home') setActiveCategory('all');
          }} 
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />
      )}
      
      <main className="flex-grow">
        {renderView()}
      </main>

      {view !== 'admin' && (
        <footer className="bg-gray-900 text-white py-16 border-t border-gray-800">
          <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-1">
              <h3 className="text-2xl font-bold mb-6">متجر النخبة</h3>
              <p className="text-gray-400 leading-relaxed mb-6">منصتك الأولى في المغرب للتسوق الآمن والمضمون. نوفر لك الجودة العالية مع الدفع عند الاستلام.</p>
              <div className="flex space-x-reverse space-x-4">
                <div className="bg-gray-800 p-2 rounded-lg hover:bg-emerald-600 transition-colors cursor-pointer"><Facebook size={20} /></div>
                <div className="bg-gray-800 p-2 rounded-lg hover:bg-emerald-600 transition-colors cursor-pointer"><Smartphone size={20} /></div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">أقسام المتجر</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="hover:text-emerald-500 transition-colors cursor-pointer" onClick={() => setActiveCategory('electronics')}>إلكترونيات</li>
                <li className="hover:text-emerald-500 transition-colors cursor-pointer" onClick={() => setActiveCategory('home')}>منتجات منزلية</li>
                <li className="hover:text-emerald-500 transition-colors cursor-pointer" onClick={() => setActiveCategory('cars')}>سيارات</li>
                <li className="hover:text-emerald-500 transition-colors cursor-pointer" onClick={() => setActiveCategory('all')}>وصل حديثاً</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">روابط سريعة</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="hover:text-emerald-500 transition-colors cursor-pointer">سياسة التوصيل</li>
                <li className="hover:text-emerald-500 transition-colors cursor-pointer">سياسة الإرجاع</li>
                <li className="hover:text-emerald-500 transition-colors cursor-pointer">تواصل معنا</li>
                <li className="hover:text-emerald-500 transition-colors cursor-pointer" onClick={() => setView('admin')}>لوحة التحكم</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">النشرة البريدية</h4>
              <p className="text-gray-400 mb-6 text-sm">اشترك للحصول على آخر العروض والتحديثات</p>
              <div className="flex bg-gray-800 p-1 rounded-xl">
                <input type="email" placeholder="بريدك الإلكتروني" className="bg-transparent border-none flex-grow px-3 text-sm focus:ring-0" />
                <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-bold text-sm">اشتراك</button>
              </div>
            </div>
          </div>
          <div className="container mx-auto px-4 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            <p>© 2024 متجر النخبة المغربي. جميع الحقوق محفوظة.</p>
          </div>
        </footer>
      )}

      {/* Persistent Call-to-Action for Mobile in home/product view */}
      {view === 'home' && (
        <div className="md:hidden sticky bottom-0 z-40 bg-white/80 backdrop-blur-md border-t p-4 flex justify-between items-center shadow-2xl">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500">سعر يبدأ من</span>
            <span className="font-bold text-emerald-600">1,200 د.م.</span>
          </div>
          <button 
            onClick={() => setView('cart')}
            className="bg-emerald-600 text-white px-8 py-3 rounded-full font-bold shadow-lg"
          >
            عرض السلة
          </button>
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
