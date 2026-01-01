
import React, { useState } from 'react';
import { useApp } from '../store/AppContext.tsx';
import { CheckCircle, Truck, ShieldCheck, CreditCard } from 'lucide-react';

interface CheckoutProps {
  onSuccess: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onSuccess }) => {
  const { placeOrder, cart } = useApp();
  const [formData, setFormData] = useState({ name: '', city: '', phone: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      placeOrder(formData);
      setIsSubmitting(false);
      onSuccess();
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-gray-900 mb-4">إتمام الطلب</h1>
        <p className="text-gray-500">يرجى ملء المعلومات التالية لتأكيد طلبك</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Checkout Form */}
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold mb-8 border-b pb-4">معلومات الشحن</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">الاسم الكامل</label>
              <input 
                required
                type="text" 
                placeholder="أدخل اسمك الكامل"
                className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">المدينة</label>
              <input 
                required
                type="text" 
                placeholder="مثل: الدار البيضاء، الرباط..."
                className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
                value={formData.city}
                onChange={(e) => setFormData({...formData, city: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">رقم الهاتف</label>
              <input 
                required
                type="tel" 
                placeholder="06XXXXXXXX"
                className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex items-start">
              <ShieldCheck className="text-emerald-600 ml-3 shrink-0" size={24} />
              <p className="text-sm text-emerald-800 leading-relaxed">طلبك محمي. الدفع يتم عند الاستلام بعد فحص المنتج.</p>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`w-full bg-emerald-600 text-white py-5 rounded-2xl font-bold text-xl transition-all shadow-xl hover:shadow-emerald-200 ${isSubmitting ? 'opacity-70 cursor-wait' : 'hover:bg-emerald-700 active:scale-95'}`}
            >
              {isSubmitting ? 'جاري تأكيد الطلب...' : 'تأكيد الطلب الآن'}
            </button>
          </form>
        </div>

        {/* Order Summary Summary */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold mb-6">ملخص المشتريات</h2>
            <div className="max-h-64 overflow-y-auto pr-2 space-y-4 mb-6">
              {cart.map(item => (
                <div key={item.id} className="flex items-center justify-between py-2 border-b border-dashed last:border-0">
                  <div className="flex items-center space-x-reverse space-x-3">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                    <div>
                      <p className="text-sm font-bold">{item.name}</p>
                      <p className="text-xs text-gray-500">الكمية: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-bold text-sm">{(item.price * item.quantity).toLocaleString()} د.م.</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center text-2xl font-black text-emerald-600">
              <span>المجموع الكلي:</span>
              <span>{total.toLocaleString()} د.م.</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <Truck className="text-blue-500 mb-3" size={32} />
              <h4 className="font-bold text-sm">توصيل سريع</h4>
              <p className="text-xs text-gray-400 mt-1">24-48 ساعة</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <CreditCard className="text-orange-500 mb-3" size={32} />
              <h4 className="font-bold text-sm">دفع آمن</h4>
              <p className="text-xs text-gray-400 mt-1">عند الاستلام</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
