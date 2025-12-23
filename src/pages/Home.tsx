import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, TrendingUp, Truck, ShieldCheck } from 'lucide-react';
import { products } from '../data/mockData';
import { ProductCard } from '../components/ui/ProductCard';
import { motion } from 'framer-motion';

export const Home = () => {
  const featuredProducts = products.filter(p => p.isFeatured);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1920" 
            alt="Hair Salon Banner" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center">
          <div className="max-w-xl text-white space-y-6">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium border border-white/30"
            >
              ✨ تخصصی‌ترین محصولات مو و زیبایی
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold leading-tight"
            >
              مستر برند میکاپ <br/>
              <span className="text-primary-300 text-3xl md:text-5xl mt-2 block">نمایندگی AGI Max و VIVASH</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-200"
            >
              ارائه دهنده برترین برندهای تخصصی مو (AGI Max, EXILURE, VIVASH) با ضمانت اصالت کالا.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Link to="/shop" className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105">
                مشاهده محصولات
                <ArrowLeft size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Sparkles className="w-8 h-8 text-primary-500" />, title: 'برندهای اورجینال', desc: 'نمایندگی رسمی AGI Max و VIVASH' },
            { icon: <Truck className="w-8 h-8 text-primary-500" />, title: 'ارسال به سراسر کشور', desc: 'بسته‌بندی ایمن و ارسال سریع' },
            { icon: <ShieldCheck className="w-8 h-8 text-primary-500" />, title: 'مشاوره تخصصی', desc: 'راهنمایی خرید محصولات سالنی' },
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="bg-primary-50 p-3 rounded-xl">{feature.icon}</div>
              <div>
                <h3 className="font-bold text-gray-800">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">محصولات ویژه</h2>
            <p className="text-gray-500">پرفروش‌ترین محصولات احیا و صافی</p>
          </div>
          <Link to="/shop" className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
            مشاهده همه <ArrowLeft size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* AI Recommendation Teaser */}
      <section className="bg-gray-900 text-white py-16 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-1/2">
            <div className="inline-flex items-center gap-2 bg-primary-600/20 text-primary-300 px-3 py-1 rounded-full text-sm font-medium mb-4 border border-primary-500/30">
              <Sparkles size={14} />
              آنالیز هوشمند مو
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">بهترین محصول برای جنس موی شما چیست؟</h2>
            <p className="text-gray-300 mb-8 text-lg">
              به زودی با هوش مصنوعی مستر برند میکاپ، وضعیت سلامت موهای خود را بررسی کنید و محصول مناسب (کراتین، پروتئین یا بوتاکس) را پیدا کنید.
            </p>
            <button className="bg-white text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors cursor-not-allowed opacity-80">
              به زودی ...
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center">
             <div className="relative w-64 h-64 bg-gradient-to-tr from-primary-500 to-purple-600 rounded-full blur-3xl opacity-30 absolute"></div>
             <TrendingUp className="w-48 h-48 text-primary-400 relative z-10" strokeWidth={1} />
          </div>
        </div>
      </section>
    </div>
  );
};
