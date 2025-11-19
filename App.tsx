
import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import { Product, CartItem, User } from './types';
import { StorageService } from './services/storage';

// Pages
import HomePage from './pages/HomePage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AdminDashboard from './pages/AdminDashboard';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';

// Constants
const INACTIVITY_LIMIT = 15 * 60 * 1000; // 15 Minutes

// Scroll to top helper
const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const inactivityTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Check session on load
  useEffect(() => {
    const storedUser = localStorage.getItem('decori_session');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    const storedCart = localStorage.getItem('decori_cart');
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('decori_cart', JSON.stringify(cart));
  }, [cart]);

  // Session Timeout Logic
  useEffect(() => {
    if (!currentUser) return;

    const resetTimer = () => {
        if (inactivityTimer.current) clearTimeout(inactivityTimer.current);
        inactivityTimer.current = setTimeout(() => {
            handleLogout();
            alert('تم تسجيل الخروج تلقائياً لعدم النشاط حفاظاً على أمانك.');
        }, INACTIVITY_LIMIT);
    };

    // Listen for activity
    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keydown', resetTimer);
    window.addEventListener('click', resetTimer);

    // Init timer
    resetTimer();

    return () => {
        if (inactivityTimer.current) clearTimeout(inactivityTimer.current);
        window.removeEventListener('mousemove', resetTimer);
        window.removeEventListener('keydown', resetTimer);
        window.removeEventListener('click', resetTimer);
    };
  }, [currentUser]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('decori_session', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('decori_session');
  };

  const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
    if (!currentUser) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <Router>
      <ScrollToTop />
      <Layout 
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} 
        isAuthenticated={!!currentUser}
        onLogout={handleLogout}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ProductListPage addToCart={addToCart} />} />
          <Route path="/product/:id" element={<ProductDetailPage addToCart={addToCart} />} />
          <Route 
            path="/cart" 
            element={
              <CartPage 
                cart={cart} 
                removeFromCart={removeFromCart} 
                clearCart={clearCart}
              />
            } 
          />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute>
                <AdminDashboard currentUser={currentUser} />
              </ProtectedRoute>
            } 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
