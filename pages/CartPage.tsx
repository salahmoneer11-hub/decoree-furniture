
import React, { useState } from 'react';
import { Trash2, CreditCard, CheckCircle, ShoppingBag, Building } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CartItem, SiteSettings } from '../types';
import { StorageService } from '../services/storage';

interface CartPageProps {
  cart: CartItem[];
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

const CartPage: React.FC<CartPageProps> = ({ cart, removeFromCart, clearCart }) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'transfer'>('cash');
  const settings = StorageService.getSettings();

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = total > 5000 ? 0 : 250;
  const finalTotal = total + shipping;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCheckingOut(true);
    // Simulate API call
    setTimeout(() => {
      setIsCheckingOut(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">شكراً لطلبك!</h2>
        <p className="text-gray-600 mb-8 max-w-md">تم استلام طلبك بنجاح وسيتم التواصل معك قريباً لتأكيد تفاصيل التوصيل.</p>
        <Link to="/" className="bg-gold-500 text-white px-8 py-3 rounded-full font-medium hover:bg-gold-600 transition-colors">
          العودة للرئيسية
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-10 h-10 text-gray-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">السلة فارغة</h2>
        <p className="text-gray-500 mb-8">لم تقم بإضافة أي منتجات بعد.</p>
        <Link to="/shop" className="bg-gray-900 text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
          تصفح المنتجات
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">سلة المشتريات</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.category}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-400 hover:text-red-600 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex justify-between items-end">
                   <span className="text-sm text-gray-500">الكمية: {item.quantity}</span>
                   <span className="font-bold text-gray-900">{(item.price * item.quantity).toLocaleString()} ر.س</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary & Checkout */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit sticky top-24">
          <h2 className="text-xl font-bold text-gray-900 mb-6">ملخص الطلب</h2>
          
          <div className="space-y-4 mb-6 border-b border-gray-100 pb-6">
            <div className="flex justify-between text-gray-600">
              <span>المجموع الفرعي</span>
              <span>{total.toLocaleString()} ر.س</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>الشحن</span>
              <span>{shipping === 0 ? 'مجاني' : `${shipping} ر.س`}</span>
            </div>
            <div className="flex justify-between font-bold text-xl text-gray-900 pt-2">
              <span>الإجمالي</span>
              <span>{finalTotal.toLocaleString()} ر.س</span>
            </div>
          </div>

          <form onSubmit={handleCheckout} className="space-y-4">
            <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <CreditCard className="w-5 h-5" /> طريقة الدفع
            </h3>
            
            <div className="space-y-2">
                <label className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'cash' ? 'border-gold-500 bg-gold-50' : 'hover:bg-gray-50'}`}>
                    <input type="radio" name="payment" value="cash" checked={paymentMethod === 'cash'} onChange={() => setPaymentMethod('cash')} className="text-gold-600 focus:ring-gold-500" />
                    <span className="text-sm font-medium">الدفع عند الاستلام</span>
                </label>
                <label className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'transfer' ? 'border-gold-500 bg-gold-50' : 'hover:bg-gray-50'}`}>
                    <input type="radio" name="payment" value="transfer" checked={paymentMethod === 'transfer'} onChange={() => setPaymentMethod('transfer')} className="text-gold-600 focus:ring-gold-500" />
                    <div className="flex flex-col">
                        <span className="text-sm font-medium">تحويل بنكي</span>
                        {paymentMethod === 'transfer' && (
                            <div className="mt-2 text-xs text-gray-600 space-y-1">
                                <p><strong>البنك:</strong> {settings.paymentBankName}</p>
                                <p><strong>IBAN:</strong> {settings.paymentIban}</p>
                            </div>
                        )}
                    </div>
                </label>
                 <label className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'card' ? 'border-gold-500 bg-gold-50' : 'hover:bg-gray-50'}`}>
                    <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="text-gold-600 focus:ring-gold-500" />
                    <span className="text-sm font-medium">بطاقة ائتمان (قريباً)</span>
                </label>
            </div>

            <button 
              type="submit" 
              disabled={isCheckingOut}
              className="w-full bg-gold-500 text-white py-3 rounded-lg font-bold hover:bg-gold-600 transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-6"
            >
              {isCheckingOut ? 'جاري المعالجة...' : 'إتمام الطلب'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
