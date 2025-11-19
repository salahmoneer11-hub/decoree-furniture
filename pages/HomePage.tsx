
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import { Product, Category, SiteSettings } from '../types';
import { StorageService } from '../services/storage';

const HomePage: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(StorageService.getSettings());

  useEffect(() => {
    const allProducts = StorageService.getProducts();
    setFeaturedProducts(allProducts.filter(p => p.isFeatured).slice(0, 3));
    setSettings(StorageService.getSettings());
  }, []);

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={settings.heroImageUrl} 
            alt="Main Hero" 
            className="w-full h-full object-cover opacity-50 transition-opacity duration-500"
          />
        </div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-gold-100 font-serif drop-shadow-lg">
            {settings.heroTitle}
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-gray-200 font-light leading-relaxed drop-shadow-md">
             {settings.heroSubtitle}
          </p>
          <Link 
            to="/shop" 
            className="inline-flex items-center gap-2 bg-gold-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-gold-600 transition-all transform hover:scale-105 shadow-lg shadow-gold-500/30"
          >
            تصفح الكتالوج
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">أقسامنا المميزة</h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
                { name: 'أطقم الكنب', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800', cat: Category.SOFA },
                { name: 'الصالونات الفاخرة', image: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=800', cat: Category.SALON },
                { name: 'غرف النوم', image: 'https://images.unsplash.com/photo-1505693416388-b0346805fa92?q=80&w=800', cat: Category.BEDROOM },
            ].map((cat, idx) => (
                <Link to={`/shop`} key={idx} className="group relative h-80 rounded-2xl overflow-hidden shadow-xl cursor-pointer">
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-0 right-0 p-8">
                        <h3 className="text-2xl font-bold text-white mb-2">{cat.name}</h3>
                        <span className="text-gold-300 text-sm group-hover:text-white transition-colors flex items-center gap-1">
                            تسوق الآن <ArrowLeft className="w-4 h-4" />
                        </span>
                    </div>
                </Link>
            ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">أحدث الموديلات</h2>
                    <div className="w-24 h-1 bg-gold-500 mt-4 rounded-full"></div>
                </div>
                <Link to="/shop" className="text-gold-600 font-medium hover:text-gold-700 flex items-center gap-1">
                    عرض الكتالوج <ArrowLeft className="w-4 h-4" />
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredProducts.map((product) => (
                    <Link to={`/product/${product.id}`} key={product.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
                        <div className="relative h-64 overflow-hidden bg-gray-200">
                            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            {product.isFeatured && (
                                <div className="absolute top-4 right-4 bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                                    <Star className="w-3 h-3 fill-current" /> مميز
                                </div>
                            )}
                        </div>
                        <div className="p-6">
                            <p className="text-sm text-gold-600 font-medium mb-1">{product.category}</p>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                            <p className="text-gray-500 text-sm line-clamp-2 mb-4 h-10">{product.description}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-xl font-bold text-gray-900">{product.price.toLocaleString()} ر.س</span>
                                <span className="text-sm text-gray-400 underline">التفاصيل</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
      </section>

      {/* About Short */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
         <div>
             <h2 className="text-3xl font-bold text-gray-900 mb-6">{settings.aboutTitle}</h2>
             <p className="text-gray-600 leading-loose mb-6 text-lg whitespace-pre-line">
                 {settings.aboutText}
             </p>
             <div className="flex gap-4">
                 <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-gray-100 flex-1">
                     <span className="block text-3xl font-bold text-gold-500 mb-1">1992</span>
                     <span className="text-sm text-gray-500">عام التأسيس</span>
                 </div>
                 <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-gray-100 flex-1">
                     <span className="block text-3xl font-bold text-gold-500 mb-1">A-Z</span>
                     <span className="text-sm text-gray-500">حلول متكاملة</span>
                 </div>
             </div>
         </div>
         <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
             <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?q=80&w=800" alt="About Us" className="w-full h-full object-cover" />
         </div>
      </section>
    </div>
  );
};

export default HomePage;
