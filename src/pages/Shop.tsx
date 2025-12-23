import React, { useState, useMemo } from 'react';
import { Filter, Search } from 'lucide-react';
import { products, categories } from '../data/mockData';
import { ProductCard } from '../components/ui/ProductCard';

export const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState(5000000);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.name.includes(searchQuery) || product.description.includes(searchQuery);
      const matchesPrice = product.price <= priceRange;
      return matchesCategory && matchesSearch && matchesPrice;
    });
  }, [selectedCategory, searchQuery, priceRange]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
            <div className="flex items-center gap-2 mb-6 text-gray-800 font-bold text-lg border-b pb-4">
              <Filter size={20} />
              فیلترها
            </div>

            {/* Search */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">جستجو</label>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="نام محصول..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2 px-3 pr-9 text-sm focus:ring-2 focus:ring-primary-200 focus:border-primary-400 outline-none"
                />
                <Search className="absolute right-3 top-2.5 text-gray-400 w-4 h-4" />
              </div>
            </div>

            {/* Categories */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">دسته‌بندی</label>
              <div className="space-y-2">
                {categories.map(cat => (
                  <label key={cat.id} className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="category" 
                      checked={selectedCategory === cat.id}
                      onChange={() => setSelectedCategory(cat.id)}
                      className="text-primary-600 focus:ring-primary-500"
                    />
                    <span className={`text-sm ${selectedCategory === cat.id ? 'text-primary-600 font-bold' : 'text-gray-600 group-hover:text-primary-600'}`}>
                      {cat.name}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                حداکثر قیمت: <span className="text-primary-600">{new Intl.NumberFormat('fa-IR').format(priceRange)} تومان</span>
              </label>
              <input 
                type="range" 
                min="0" 
                max="5000000" 
                step="50000" 
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-primary-600"
              />
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="mb-6 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">محصولات</h1>
            <span className="text-gray-500 text-sm">{filteredProducts.length} کالا</span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
              <p className="text-gray-500 text-lg">محصولی با این مشخصات یافت نشد.</p>
              <button 
                onClick={() => {setSelectedCategory('all'); setSearchQuery(''); setPriceRange(5000000);}}
                className="mt-4 text-primary-600 hover:underline"
              >
                پاک کردن فیلترها
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
