
import React, { useState } from 'react';
import { useApp } from '../store/AppContext.tsx';
import { 
  LayoutDashboard, ShoppingBag, Settings, PieChart, Users, 
  PlusCircle, Trash2, ExternalLink, Database, Globe, 
  Facebook, Mail, MessageSquare, Code, Download, FileText
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { orders, products, settings, updateSettings, deleteProduct, addProduct } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'products' | 'settings' | 'export'>('overview');
  const [localSettings, setLocalSettings] = useState(settings);

  const stats = [
    { label: 'إجمالي المبيعات', value: orders.reduce((acc, o) => acc + o.total, 0).toLocaleString() + ' د.م.', icon: PieChart, color: 'text-emerald-500' },
    { label: 'الطلبات الجديدة', value: orders.length, icon: ShoppingBag, color: 'text-blue-500' },
    { label: 'المنتجات النشطة', value: products.length, icon: Database, color: 'text-purple-500' },
    { label: 'زوار اليوم', value: '1,284', icon: Users, color: 'text-orange-500' },
  ];

  const handleSaveSettings = () => {
    updateSettings(localSettings);
    alert('تم حفظ الإعدادات بنجاح!');
  };

  const handleExport = () => {
    const data = {
      siteName: "متجر النخبة",
      products,
      settings,
      timestamp: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'store-deployment-config.json';
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      {/* Admin Sidebar */}
      <aside className="w-full lg:w-72 bg-gray-900 text-gray-300 p-6">
        <div className="flex items-center mb-12 text-white">
          <div className="bg-emerald-600 p-2 rounded-lg ml-3">
            <LayoutDashboard size={24} />
          </div>
          <span className="text-xl font-bold">لوحة التحكم</span>
        </div>
        
        <nav className="space-y-2">
          {[
            { id: 'overview', label: 'نظرة عامة', icon: LayoutDashboard },
            { id: 'orders', label: 'إدارة الطلبات', icon: ShoppingBag },
            { id: 'products', label: 'المنتجات', icon: Database },
            { id: 'settings', label: 'إعدادات التتبع والدومين', icon: Settings },
            { id: 'export', label: 'تحميل الموقع / تصدير', icon: Download },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center p-4 rounded-xl transition-all ${activeTab === item.id ? 'bg-emerald-600 text-white font-bold' : 'hover:bg-gray-800'}`}
            >
              <item.icon size={20} className="ml-3" />
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Admin Content */}
      <main className="flex-1 p-6 lg:p-12 overflow-y-auto max-h-screen no-scrollbar">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-900">نظرة عامة على المتجر</h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                  <div className={`p-4 rounded-xl bg-gray-50 ml-4 ${stat.color}`}>
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">{stat.label}</p>
                    <p className="text-xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-xl font-bold mb-6">آخر الطلبات</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-right">
                  <thead>
                    <tr className="text-gray-400 border-b">
                      <th className="pb-4 font-medium">الزبون</th>
                      <th className="pb-4 font-medium">المدينة</th>
                      <th className="pb-4 font-medium">التاريخ</th>
                      <th className="pb-4 font-medium">المبلغ</th>
                      <th className="pb-4 font-medium">الحالة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {orders.map(order => (
                      <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                        <td className="py-4 font-bold">{order.customerName}</td>
                        <td className="py-4 text-gray-600">{order.city}</td>
                        <td className="py-4 text-gray-600">{order.date}</td>
                        <td className="py-4 font-bold text-emerald-600">{order.total.toLocaleString()} د.م.</td>
                        <td className="py-4">
                          <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">قيد الانتظار</span>
                        </td>
                      </tr>
                    ))}
                    {orders.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-gray-400">لا توجد طلبات حالياً</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-900">إعدادات التتبع والربط</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Pixel Settings */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                <h3 className="text-lg font-bold flex items-center border-b pb-4">
                  <Code className="ml-2 text-blue-500" size={20} />
                  أكواد التتبع (Pixels)
                </h3>
                
                <div>
                  <label className="block text-sm font-bold mb-2">Facebook Pixel ID</label>
                  <div className="relative">
                    <Facebook className="absolute right-3 top-3 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      className="w-full pr-10 pl-4 py-3 bg-gray-50 border rounded-xl"
                      value={localSettings.fbPixel}
                      onChange={e => setLocalSettings({...localSettings, fbPixel: e.target.value})}
                      placeholder="Enter ID..."
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">Google Analytics / Pixel</label>
                  <div className="relative">
                    <Globe className="absolute right-3 top-3 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      className="w-full pr-10 pl-4 py-3 bg-gray-50 border rounded-xl"
                      value={localSettings.googlePixel}
                      onChange={e => setLocalSettings({...localSettings, googlePixel: e.target.value})}
                      placeholder="G-XXXXXXXXXX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">TikTok Pixel ID</label>
                  <div className="relative">
                    <MessageSquare className="absolute right-3 top-3 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      className="w-full pr-10 pl-4 py-3 bg-gray-50 border rounded-xl"
                      value={localSettings.tiktokPixel}
                      onChange={e => setLocalSettings({...localSettings, tiktokPixel: e.target.value})}
                      placeholder="Enter ID..."
                    />
                  </div>
                </div>
              </div>

              {/* Automation & Domain */}
              <div className="space-y-8">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                  <h3 className="text-lg font-bold flex items-center border-b pb-4">
                    <Database className="ml-2 text-emerald-500" size={20} />
                    ربط البيانات التلقائي
                  </h3>
                  <div>
                    <label className="block text-sm font-bold mb-2">رابط Google Sheets (Webhook)</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 bg-gray-50 border rounded-xl"
                      value={localSettings.googleSheetsUrl}
                      onChange={e => setLocalSettings({...localSettings, googleSheetsUrl: e.target.value})}
                      placeholder="https://script.google.com/..."
                    />
                    <p className="text-[10px] text-gray-400 mt-2">سيتم إرسال كل طلب جديد تلقائياً إلى الملف المحدد.</p>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                  <h3 className="text-lg font-bold flex items-center border-b pb-4">
                    <Globe className="ml-2 text-purple-500" size={20} />
                    إعدادات الدومين
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-sm font-bold mb-2">اسم النطاق (Domain)</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 bg-gray-50 border rounded-xl"
                        value={localSettings.domain}
                        onChange={e => setLocalSettings({...localSettings, domain: e.target.value})}
                        placeholder="example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Name Server</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 bg-gray-50 border rounded-xl"
                        value={localSettings.nameServer}
                        onChange={e => setLocalSettings({...localSettings, nameServer: e.target.value})}
                        placeholder="ns1.cloud.com"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold flex items-center border-b pb-4 mb-6">
                <Code className="ml-2 text-gray-700" size={20} />
                أكواد JavaScript مخصصة (Header/Footer)
              </h3>
              <textarea 
                rows={6}
                className="w-full p-4 bg-gray-900 text-emerald-400 font-mono text-sm rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="<!-- أضف أكواد التتبع هنا -->"
                value={localSettings.customScripts}
                onChange={e => setLocalSettings({...localSettings, customScripts: e.target.value})}
              />
            </div>

            <div className="flex justify-end">
              <button 
                onClick={handleSaveSettings}
                className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-bold shadow-lg hover:bg-emerald-700 active:scale-95 transition-all"
              >
                حفظ التغييرات
              </button>
            </div>
          </div>
        )}

        {activeTab === 'export' && (
          <div className="max-w-4xl space-y-8">
            <h1 className="text-3xl font-bold text-gray-900">تحميل الموقع وتصديره</h1>
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 text-center">
              <div className="bg-blue-50 inline-block p-10 rounded-full mb-8">
                <Download size={80} className="text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold mb-4">جاهز للنشر؟</h2>
              <p className="text-gray-500 mb-10 text-lg leading-relaxed">
                يمكنك تصدير نسخة كاملة من إعدادات موقعك والمنتجات لاستخدامها في الاستضافة الخاصة بك أو رفعها على GitHub. النسخة المصدرة بصيغة JSON متوافقة مع محرك التشغيل الخاص بنا.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 text-right">
                <div className="bg-gray-50 p-6 rounded-2xl border border-dashed border-gray-300">
                  <h4 className="font-bold flex items-center mb-2">
                    <FileText className="ml-2 text-gray-600" size={18} />
                    ملفات HTML/CSS/JS
                  </h4>
                  <p className="text-sm text-gray-500">سيتم تجميع كافة الأكواد في ملفات مضغوطة جاهزة للرفع.</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border border-dashed border-gray-300">
                  <h4 className="font-bold flex items-center mb-2">
                    <ExternalLink className="ml-2 text-gray-600" size={18} />
                    GitHub Integration
                  </h4>
                  <p className="text-sm text-gray-500">إمكانية ربط الموقع مباشرة مع مستودع خاص للنشر التلقائي.</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-reverse sm:space-x-4">
                <button 
                  onClick={handleExport}
                  className="w-full sm:w-auto bg-gray-900 text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center hover:bg-black transition-all"
                >
                  <Download className="ml-2" size={20} />
                  تصدير ملف الإعدادات
                </button>
                <button 
                  className="w-full sm:w-auto bg-emerald-600 text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center hover:bg-emerald-700 transition-all shadow-lg"
                  onClick={() => alert('جاري تحضير ملفات الموقع...')}
                >
                  <Code className="ml-2" size={20} />
                  تحميل كود المصدر الكامل
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Placeholder for Orders and Products views */}
        {(activeTab === 'orders' || activeTab === 'products') && (
           <div className="flex flex-col items-center justify-center h-[60vh] text-center bg-white rounded-3xl border border-dashed border-gray-300">
             <div className="bg-gray-100 p-8 rounded-full mb-6">
               <Database size={60} className="text-gray-300" />
             </div>
             <h3 className="text-xl font-bold text-gray-900">هذه الميزة تحت التطوير</h3>
             <p className="text-gray-500 mt-2">إدارة {activeTab === 'orders' ? 'الطلبات بالتفصيل' : 'كتالوج المنتجات'} ستكون متاحة قريباً في التحديث القادم.</p>
             <button 
              onClick={() => setActiveTab('overview')}
              className="mt-8 text-emerald-600 font-bold underline"
             >
               العودة للرئيسية
             </button>
           </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
