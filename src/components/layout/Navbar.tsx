import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
  const { cart, user, logout } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-primary-600 tracking-tighter flex items-center gap-1">
            مستربرند<span className="text-gray-800">میکاپ</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 space-x-reverse">
            <Link to="/" className="text-gray-600 hover:text-primary-600 transition-colors">خانه</Link>
            <Link to="/shop" className="text-gray-600 hover:text-primary-600 transition-colors">فروشگاه</Link>
            <Link to="/about" className="text-gray-600 hover:text-primary-600 transition-colors">درباره ما</Link>
            {user?.role === 'admin' && (
               <Link to="/admin" className="text-primary-600 font-medium flex items-center gap-1">
                 <LayoutDashboard size={18} />
                 پنل مدیریت
               </Link>
            )}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="relative hidden sm:block">
              <input 
                type="text" 
                placeholder="جستجو..." 
                className="bg-gray-100 rounded-full py-1.5 px-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200 w-48 transition-all focus:w-64"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            </div>

            <Link to="/cart" className="relative text-gray-600 hover:text-primary-600 transition-colors">
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative group">
                <button className="flex items-center gap-2 text-gray-600 hover:text-primary-600">
                  <User className="w-6 h-6" />
                </button>
                <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 hidden group-hover:block border border-gray-100">
                  <div className="px-4 py-2 border-b border-gray-100 text-sm font-medium text-gray-700">
                    {user.name}
                  </div>
                  <button onClick={() => { logout(); navigate('/'); }} className="w-full text-right px-4 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2">
                    <LogOut size={16} />
                    خروج
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="text-gray-600 hover:text-primary-600">
                <User className="w-6 h-6" />
              </Link>
            )}

            <button className="md:hidden text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-4 space-y-1 flex flex-col">
              <Link to="/" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-md" onClick={() => setIsMenuOpen(false)}>خانه</Link>
              <Link to="/shop" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-md" onClick={() => setIsMenuOpen(false)}>فروشگاه</Link>
              {user?.role === 'admin' && (
                <Link to="/admin" className="block px-3 py-2 text-base font-medium text-primary-600 hover:bg-primary-50 rounded-md" onClick={() => setIsMenuOpen(false)}>پنل مدیریت</Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
