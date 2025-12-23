import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '../../types';
import { formatPrice } from '../../lib/utils';
import { useStore } from '../../store/useStore';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useStore();

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 group"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        {product.isNew && (
          <span className="absolute top-3 right-3 bg-primary-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            جدید
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/50 to-transparent flex justify-center">
             <button 
                onClick={(e) => {
                    e.preventDefault();
                    addToCart(product);
                }}
                className="bg-white text-primary-600 hover:bg-primary-50 font-medium py-2 px-6 rounded-full shadow-lg flex items-center gap-2 text-sm transform active:scale-95 transition-all"
             >
                <ShoppingCart size={16} />
                افزودن به سبد
             </button>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-gray-500">{product.category}</span>
            <div className="flex items-center text-yellow-400 text-xs">
                <Star size={12} fill="currentColor" />
                <span className="mr-1 text-gray-400">{product.rating}</span>
            </div>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-gray-800 font-bold text-lg mb-2 line-clamp-1 hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-2">
          <span className="text-primary-600 font-bold text-lg">
            {formatPrice(product.price)}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
