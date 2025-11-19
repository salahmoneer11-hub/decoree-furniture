
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, User as UserIcon, LogOut, Phone, MapPin, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { StorageService } from '../services/storage';
import { SiteSettings } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  cartCount: number;
  isAuthenticated: boolean;
  onLogout: () => void;
}

const Logo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="4" width="6" height="20" fill="#374151"/>
      <rect x="8" y="24" width="6" height="8" fill="#cc882e"/>
      
      <rect x="17" y="10" width="6" height="20" fill="#374151"/>
      <rect x="17" y="30" width="6" height="8" fill="#cc882e"/>

      <rect x="26" y="16" width="6" height="20" fill="#374151"/>
      <rect x="26" y="36" width="6" height="8" fill="#cc882e"/>
  </svg>
);

const Brand = () => (
  <div className="flex items-center gap-2">
    <Logo />
    <div className="flex flex-col items-start justify-center">
      <span className="font-serif text-2xl text-gold-600 font-bold leading-none pt-1">decoree</span>
      <span className="text-[0.6rem] text-gray-800 tracking-[0.2em] font-sans font-bold uppercase leading-tight">FURNITURE</span>
    </div>
  </div>
);

const Layout: React.FC<LayoutProps> = ({ children, cartCount, isAuthenticated, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [settings, setSettings] = useState<SiteSettings>(StorageService.getSettings());
  const location = useLocation();
  const navigate = useNavigate();

  // Refresh settings on route change to ensure footer is up to date after admin edits
  useEffect(() => {
    setSettings(StorageService.getSettings());
    setIsMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'الكتالوج', path: '/shop' },
    { name: 'عن الشركة', path: '/about' }, // Usually just scrolls or separate page, kept simple
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Header */}
      <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gold-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 hover:opacity-90 transition-opacity">
                <Brand />
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex md:items-center md:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'text-gold-600'
                      : 'text-gray-600 hover:text-gold-500'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              {isAuthenticated && (
                 <Link
                  to="/admin"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === '/admin'
                      ? 'text-gold-600'
                      : 'text-gray-600 hover:text-gold-500'
                  }`}
                >
                  لوحة التحكم
                </Link>
              )}
            </div>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-4">
              <Link to="/cart" className="relative p-2 text-gray-600 hover:text-gold-500 transition-colors">
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-gold-600 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>

              {isAuthenticated ? (
                <button
                  onClick={onLogout}
                  className="flex items-center gap-1 text-sm font-medium text-red-500 hover:text-red-600 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span>خروج</span>
                </button>
              ) : (
                 <Link to="/login" className="p-2 text-gray-400 hover:text-gold-500 transition-colors">
                    <UserIcon className="w-6 h-6" />
                 </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-md text-gray-600 hover:text-gray-900 focus:outline-none"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                     location.pathname === link.path
                      ? 'bg-gold-50 text-gold-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              {isAuthenticated && (
                <Link
                  to="/admin"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                >
                  لوحة التحكم
                </Link>
              )}
              <Link
                to="/cart"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              >
                السلة ({cartCount})
              </Link>
               {isAuthenticated ? (
                <button
                  onClick={onLogout}
                  className="block w-full text-right px-3 py-2 rounded-md text-base font-medium text-red-500 hover:bg-red-50"
                >
                  تسجيل خروج
                </button>
              ) : (
                <Link
                    to="/login"
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                >
                    تسجيل دخول
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8 border-t border-gold-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                 <Logo className="w-10 h-10" />
                 <div className="flex flex-col">
                    <span className="font-serif text-2xl text-gold-400 font-bold leading-none">decoree</span>
                    <span className="text-[0.6rem] text-gray-400 tracking-[0.2em] font-sans uppercase">FURNITURE</span>
                 </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                منذ عام 1992، نصنع الفخامة لمنزلك. وكلاء لأرقى المفروشات المصرية بتصاميم إيطالية عصرية.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white font-serif">روابط سريعة</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/shop" className="hover:text-gold-400 transition">تصفح المنتجات</Link></li>
                <li><Link to="/" className="hover:text-gold-400 transition">من نحن</Link></li>
                <li><Link to="/login" className="hover:text-gold-400 transition">دخول الإدارة</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white font-serif">تواصل معنا</h3>
              <div className="space-y-3 text-gray-400 text-sm">
                 <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0" />
                    <span>شارع الملكة رانيا، مبنى 365 - خلف فندق ريفال</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-gold-500 flex-shrink-0" />
                    <span dir="ltr">{settings.phoneNumber}</span>
                 </div>
              </div>
              <div className="flex space-x-4 space-x-reverse pt-4">
                {settings.socialInstagram && (
                    <a href={settings.socialInstagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold-400 transition">
                        <Instagram className="w-6 h-6" />
                    </a>
                )}
                {settings.socialFacebook && (
                    <a href={settings.socialFacebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold-400 transition">
                        <Facebook className="w-6 h-6" />
                    </a>
                )}
                 {settings.socialWhatsapp && (
                    <a href={`https://wa.me/${settings.socialWhatsapp}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold-400 transition">
                        <MessageCircle className="w-6 h-6" />
                    </a>
                )}
              </div>
            </div>
          </div>
          <div className="mt-12 border-t border-gray-800 pt-8 text-center">
              <p className="text-gray-500 text-sm">© 2024 ديكوري للأثاث. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
