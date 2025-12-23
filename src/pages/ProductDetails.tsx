import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Truck, ShieldCheck, Heart } from 'lucide-react';
import { products } from '../data/mockData';
import { useStore } from '../store/useStore';
import { formatPrice } from '../lib/utils';
import { motion } from 'framer-motion';

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useStore();
  
  const product = products.find(p => p.id === id);

  if (!product) {
    return <div className="text-center py-20">محصول یافت نشد</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          
          {/* Image Gallery */}
          <div className="bg-gray-50 p-8 flex items-center justify-center relative">
            <motion.img 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              src={product.image} 
              alt={product.name} 
              className="max-h-[500px] w-auto object-contain drop-shadow-xl rounded-lg"
            />
            <button className="absolute top-6 right-6 p-3 bg-white rounded-full shadow-md text-gray-400 hover:text-red-500 transition-colors">
              <Heart />
            </button>
          </div>

          {/* Details */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <span className="bg-gray-100 px-3 py-1 rounded-full">{product.category}</span>
              <div className="flex items-center text-yellow-400">
                <Star size={16} fill="currentColor" />
                <span className="mr-1 text-gray-600 font-medium">{product.rating}</span>
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
            
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              {product.description}
              <br />
              این محصول با فرمولاسیون ویژه و مواد اولیه درجه یک تهیه شده است. مناسب برای انواع پوست و فاقد مواد حساسیت‌زا.
            </p>

            <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-100">
               <div>
                 <span className="block text-sm text-gray-500 mb-1">قیمت نهایی</span>
                 <span className="text-3xl font-bold text-primary-600">{formatPrice(product.price)}</span>
               </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary-200 flex items-center justify-center gap-2 transition-all transform active:scale-95"
              >
                <ShoppingCart size={20} />
                افزودن به سبد خرید
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Truck className="text-primary-500" />
                ارسال رایگان بالای ۱ میلیون
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <ShieldCheck className="text-primary-500" />
                ضمانت اصالت و سلامت
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
