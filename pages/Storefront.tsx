
import React from 'react';
import { useApp } from '../store/AppContext.tsx';
import { ShoppingCart, Star } from 'lucide-react';

interface StorefrontProps {
  category: string;
}

const Storefront: React.FC<StorefrontProps> = ({ category }) => {
  const { products, addToCart } = useApp();

  const filteredProducts = category === 'all' 
    ? products 
    : products.filter(p => p.category === category);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden mb-12 bg-gradient-to-r from-emerald-600 to-emerald-800 text-white p-8 md:p-16">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">عروض حصرية على أفضل المنتجات</h1>
          <p className="text-lg md:text-xl mb-8 opacity-90 leading-relaxed">اكتشف تشكيلة واسعة من الإلكترونيات، السيارات، ومستلزمات المنزل بأفضل الأسعار في المغرب.</p>
          <button className="bg-white text-emerald-700 px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-gray-100 transition-all">تسوّق الآن</button>
        </div>
        <div className="absolute left-0 bottom-0 opacity-20 pointer-events-none">
          <ShoppingCart size={400} />
        </div>
      </div>

      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-900">
          {category === 'all' ? 'أحدث المنتجات' : 
           category === 'electronics' ? 'قسم الإلكترونيات' :
           category === 'home' ? 'قسم المنزل' : 'معرض السيارات'}
        </h2>
        <span className="text-gray-500 text-sm">{filteredProducts.length} منتج</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
        {filteredProducts.map((product) => (
          <div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
            <div className="relative aspect-square overflow-hidden bg-gray-50">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-emerald-600 shadow-sm">
                {product.category === 'electronics' ? 'إلكترونيات' : product.category === 'home' ? 'منزلي' : 'سيارات'}
              </div>
            </div>
            
            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-center space-x-reverse space-x-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
                <span className="text-xs text-gray-400 mr-2">(48 تقييم)</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors line-clamp-1">
                {product.name}
              </h3>
              <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-1">
                {product.description}
              </p>
              
              <div className="flex items-center justify-between mt-auto">
                <div className="flex flex-col">
                  <span className="text-xl font-black text-emerald-600">{product.price.toLocaleString()} <span className="text-sm font-normal">د.م.</span></span>
                </div>
                <button 
                  onClick={() => addToCart(product)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-xl shadow-md transition-all active:scale-95"
                  title="أضف إلى السلة"
                >
                  <ShoppingCart size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Storefront;
