
import React from 'react';
import { useApp } from '../store/AppContext.tsx';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';

interface CartProps {
  onCheckout: () => void;
  onBack: () => void;
}

const Cart: React.FC<CartProps> = ({ onCheckout, onBack }) => {
  const { cart, removeFromCart, addToCart } = useApp();
  
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <div className="bg-gray-100 inline-block p-8 rounded-full mb-6">
          <ShoppingBag size={80} className="text-gray-400" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">سلة المشتريات فارغة</h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">يبدو أنك لم تضف أي منتج إلى السلة بعد. ابدأ بالتسوق الآن واكتشف عروضنا!</p>
        <button 
          onClick={onBack}
          className="bg-emerald-600 text-white px-8 py-4 rounded-full font-bold hover:bg-emerald-700 transition-all flex items-center mx-auto"
        >
          <ArrowRight className="ml-2" size={20} />
          العودة للتسوق
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-black text-gray-900 mb-10 text-right flex items-center">
        <ShoppingBag className="ml-3 text-emerald-600" size={32} />
        سلة المشتريات
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border flex items-center space-x-reverse space-x-4 md:space-x-8">
              <img src={item.image} alt={item.name} className="w-20 h-20 md:w-28 md:h-28 object-cover rounded-xl" />
              
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
                <p className="text-emerald-600 font-bold mb-4">{item.price.toLocaleString()} د.م.</p>
                
                <div className="flex items-center space-x-reverse space-x-3">
                  <div className="flex items-center border rounded-lg bg-gray-50">
                    <button onClick={() => addToCart(item)} className="p-2 hover:text-emerald-600 transition-colors"><Plus size={16} /></button>
                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                    <button onClick={() => {}} className="p-2 hover:text-red-500 transition-colors"><Minus size={16} /></button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors">
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
              
              <div className="text-left hidden md:block">
                <span className="text-xl font-black text-gray-900">{(item.price * item.quantity).toLocaleString()} د.م.</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 h-fit sticky top-28">
          <h2 className="text-xl font-bold mb-6">ملخص الطلب</h2>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-gray-600">
              <span>المجموع الفرعي</span>
              <span>{total.toLocaleString()} د.م.</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>التوصيل</span>
              <span className="text-emerald-600 font-bold">مجاني</span>
            </div>
            <div className="border-t pt-4 flex justify-between text-2xl font-black text-gray-900">
              <span>الإجمالي</span>
              <span>{total.toLocaleString()} د.م.</span>
            </div>
          </div>
          <button 
            onClick={onCheckout}
            className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-200 active:scale-95 flex items-center justify-center"
          >
            إتمام الطلب الآن
            <ArrowRight className="mr-2" size={20} />
          </button>
          <p className="text-center text-xs text-gray-400 mt-6">الدفع عند الاستلام متاح في جميع المدن المغربية</p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
