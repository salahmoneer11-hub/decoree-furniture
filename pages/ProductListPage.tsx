import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Filter, ShoppingCart, Search } from 'lucide-react';
import { Product, Category } from '../types';
import { StorageService } from '../services/storage';

interface ProductListPageProps {
  addToCart: (product: Product) => void;
}

const ProductListPage: React.FC<ProductListPageProps> = ({ addToCart }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceSort, setPriceSort] = useState<'asc' | 'desc' | 'normal'>('normal');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const data = StorageService.getProducts();
    setProducts(data);
    setFilteredProducts(data);
  }, []);

  useEffect(() => {
    let result = [...products];

    if (searchQuery.trim()) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (priceSort === 'asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (priceSort === 'desc') {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(result);
  }, [selectedCategory, priceSort, products, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-6">
        <div>
            <h1 className="text-3xl font-bold text-gray-900">المعرض</h1>
            <p className="text-gray-500 mt-2">استكشف تشكيلتنا المميزة من الأثاث</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4">
            {/* Search Bar */}
            <div className="relative min-w-[250px]">
                <input 
                    type="text" 
                    placeholder="بحث باسم المنتج..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pr-4 pl-10 py-2 border border-gray-300 rounded-lg focus:border-gold-500 focus:ring-2 focus:ring-gold-500 focus:ring-opacity-20 outline-none transition-all"
                />
                <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
            </div>

            <div className="flex flex-wrap gap-3 items-center">
                <select 
                    className="border-gray-300 rounded-lg shadow-sm focus:border-gold-500 focus:ring-gold-500 py-2 pr-8 pl-4"
                    value={priceSort}
                    onChange={(e) => setPriceSort(e.target.value as any)}
                >
                    <option value="normal">ترتيب افتراضي</option>
                    <option value="asc">السعر: من الأقل للأعلى</option>
                    <option value="desc">السعر: من الأعلى للأقل</option>
                </select>

                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                    <button 
                        onClick={() => setSelectedCategory('all')}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${selectedCategory === 'all' ? 'bg-gold-500 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-gold-400'}`}
                    >
                        الكل
                    </button>
                    {Object.values(Category).map(cat => (
                        <button 
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-gold-500 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-gold-400'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20">
          <Filter className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl text-gray-500">
            {searchQuery ? `لا توجد نتائج للبحث "${searchQuery}"` : 'لا توجد منتجات في هذا القسم حالياً'}
          </h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col">
              <Link to={`/product/${product.id}`} className="relative aspect-[4/3] overflow-hidden rounded-t-xl bg-gray-100">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </Link>
              
              <div className="p-5 flex-grow flex flex-col">
                <div className="mb-2">
                    <span className="text-xs text-gold-600 font-semibold bg-gold-50 px-2 py-1 rounded-md">{product.category}</span>
                </div>
                <Link to={`/product/${product.id}`}>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 hover:text-gold-600 transition-colors">{product.name}</h3>
                </Link>
                <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-grow">{product.description}</p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                  <span className="text-lg font-bold text-gray-900">{product.price.toLocaleString()} ر.س</span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="p-2 rounded-full bg-gray-900 text-white hover:bg-gold-500 transition-colors"
                    title="أضف للسلة"
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductListPage;