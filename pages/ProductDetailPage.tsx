import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowRight, Star, Truck, ShieldCheck, ZoomIn } from 'lucide-react';
import { Product } from '../types';
import { StorageService } from '../services/storage';

interface ProductDetailPageProps {
  addToCart: (product: Product) => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ addToCart }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (id) {
      const products = StorageService.getProducts();
      const found = products.find(p => p.id === id);
      setProduct(found || null);
    }
  }, [id]);

  if (!product) {
    return (
        <div className="min-h-[60vh] flex items-center justify-center flex-col gap-4">
            <h2 className="text-2xl text-gray-600">المنتج غير موجود</h2>
            <button onClick={() => navigate('/shop')} className="text-gold-600 underline">العودة للمعرض</button>
        </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-500 hover:text-gray-900 mb-8 transition-colors"
      >
        <ArrowRight className="w-4 h-4 ml-1" />
        رجوع للكتالوج
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Image Gallery */}
        <div className="space-y-6">
            {/* Main Lifestyle Image */}
            <div className="group relative aspect-video bg-gray-100 rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    عرض في الغرفة
                </div>
            </div>

            {/* Isolated Image (White Background) */}
            {product.isolatedImageUrl && (
                <div className="group relative aspect-video bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                    <img src={product.isolatedImageUrl} alt={`${product.name} isolated`} className="w-full h-full object-contain p-4" />
                    <div className="absolute bottom-4 right-4 bg-gray-200 text-gray-800 text-xs px-2 py-1 rounded">
                        تفاصيل المنتج
                    </div>
                </div>
            )}
        </div>

        {/* Product Info */}
        <div className="space-y-8 sticky top-24">
          <div>
            <span className="text-gold-600 font-medium text-sm tracking-wider bg-gold-50 px-3 py-1 rounded-full inline-block mb-4">
                {product.category}
            </span>
            <h1 className="text-4xl font-bold text-gray-900 mb-4 font-serif">{product.name}</h1>
            <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-gray-900">{product.price.toLocaleString()} ر.س</span>
                {product.isFeatured && (
                    <span className="flex items-center text-yellow-500 text-sm font-medium bg-yellow-50 px-2 py-1 rounded">
                        <Star className="w-3 h-3 ml-1 fill-current" /> منتج مميز
                    </span>
                )}
            </div>
          </div>

          <div className="prose prose-lg text-gray-600 leading-relaxed bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
             <h3 className="text-xl font-bold text-gray-900 mb-3">تفاصيل المنتج</h3>
             <p>{product.description}</p>
             
             <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col gap-2 text-sm">
                <p className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-gold-500 rounded-full"></span>
                    <strong>المنشأ:</strong> استيراد جمهورية مصر العربية
                </p>
                <p className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-gold-500 rounded-full"></span>
                    <strong>التصميم:</strong> طراز إيطالي حديث
                </p>
             </div>
          </div>

          <div className="border-t border-b border-gray-100 py-6 space-y-4">
             <div className="flex items-center gap-3 text-gray-600">
                 <Truck className="w-5 h-5 text-gold-500" />
                 <span>توصيل وتركيب مجاني للطلبات الكاملة</span>
             </div>
             <div className="flex items-center gap-3 text-gray-600">
                 <ShieldCheck className="w-5 h-5 text-gold-500" />
                 <span>ضمان شامل على الخشب والإسفنج</span>
             </div>
          </div>

          <div className="flex gap-4">
            <button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-gray-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-gold-600 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
                <ShoppingCart className="w-5 h-5" />
                إضافة للسلة
            </button>
            <button className="px-6 py-4 rounded-xl border-2 border-gray-200 font-bold text-gray-700 hover:border-gray-900 hover:text-gray-900 transition-colors">
                حفظ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;