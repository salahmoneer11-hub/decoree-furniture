
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { StorageService } from '../services/storage';
import { User } from '../types';
import { Lock, User as UserIcon, Key, ShieldCheck, ArrowLeft, AlertTriangle, Clock } from 'lucide-react';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [view, setView] = useState<'login' | 'forgot'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  // Recovery States
  const [recoveryPhrase, setRecoveryPhrase] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  // Security States
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockoutTimer, setLockoutTimer] = useState(0);
  
  const navigate = useNavigate();

  // Check for existing lockout on mount
  useEffect(() => {
    const lockoutTime = localStorage.getItem('decori_lockout');
    if (lockoutTime) {
      const remaining = parseInt(lockoutTime) - Date.now();
      if (remaining > 0) {
        setIsLocked(true);
        setLockoutTimer(Math.ceil(remaining / 1000));
      } else {
        localStorage.removeItem('decori_lockout');
      }
    }
  }, []);

  // Countdown timer for lockout
  useEffect(() => {
    if (isLocked && lockoutTimer > 0) {
      const timer = setInterval(() => {
        setLockoutTimer((prev) => {
          if (prev <= 1) {
             setIsLocked(false);
             setFailedAttempts(0);
             localStorage.removeItem('decori_lockout');
             return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isLocked, lockoutTimer]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;

    setError('');
    const users = StorageService.getUsers();
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
      setFailedAttempts(0);
      onLogin(user);
      navigate('/admin');
    } else {
      const newAttempts = failedAttempts + 1;
      setFailedAttempts(newAttempts);
      
      if (newAttempts >= 3) {
        setIsLocked(true);
        const lockoutDuration = 30; // 30 seconds
        setLockoutTimer(lockoutDuration);
        const lockoutEnd = Date.now() + (lockoutDuration * 1000);
        localStorage.setItem('decori_lockout', lockoutEnd.toString());
        setError(`تم تجاوز عدد المحاولات المسموح بها. يرجى الانتظار ${lockoutDuration} ثانية.`);
      } else {
        setError(`بيانات الدخول غير صحيحة. محاولة ${newAttempts} من 3`);
      }
    }
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const users = StorageService.getUsers();
    const user = users.find(u => u.username === username);

    if (!user) {
        setError('اسم المستخدم غير موجود');
        return;
    }

    // Check recovery phrase
    if (user.recoveryPhrase === recoveryPhrase) {
        const updatedUser = { ...user, password: newPassword };
        StorageService.saveUser(updatedUser);
        setSuccessMsg('تم تغيير كلمة المرور بنجاح. يمكنك الدخول الآن.');
        // Reset fields
        setTimeout(() => {
            setView('login');
            setPassword('');
            setSuccessMsg('');
        }, 2000);
    } else {
        setError('عبارة الاسترداد غير صحيحة');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full border border-gray-100 relative overflow-hidden">
        {/* Decor */}
        <div className={`absolute top-0 left-0 w-full h-2 ${isLocked ? 'bg-red-500' : 'bg-gold-500'}`}></div>

        <div className="text-center mb-8 flex flex-col items-center">
          <div className={`mb-4 p-4 rounded-full ${isLocked ? 'bg-red-50' : 'bg-gray-50'}`}>
             {isLocked ? (
                <Clock className="w-8 h-8 text-red-600 animate-pulse" />
             ) : (
                view === 'login' ? <Lock className="w-8 h-8 text-gold-600" /> : <ShieldCheck className="w-8 h-8 text-gold-600" />
             )}
          </div>
          <h2 className="text-2xl font-bold text-gray-900">
              {isLocked ? 'النظام مقفل مؤقتاً' : (view === 'login' ? 'تسجيل دخول الإدارة' : 'استعادة كلمة المرور')}
          </h2>
          <p className="text-gray-500 text-sm mt-2">
              {isLocked ? `يرجى الانتظار ${lockoutTimer} ثانية قبل المحاولة مجدداً` : (view === 'login' ? 'نظام محمي وآمن' : 'أدخل العبارة السرية لتعيين كلمة مرور جديدة')}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 text-center border border-red-100 flex items-center justify-center gap-2">
            <AlertTriangle className="w-4 h-4" /> {error}
          </div>
        )}

        {successMsg && (
          <div className="bg-green-50 text-green-600 p-3 rounded-lg text-sm mb-6 text-center border border-green-100">
            {successMsg}
          </div>
        )}

        {view === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-5">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">اسم المستخدم</label>
                <div className="relative">
                    <UserIcon className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" />
                    <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all disabled:bg-gray-100 disabled:text-gray-400"
                    placeholder="admin"
                    required
                    disabled={isLocked}
                    />
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور</label>
                <div className="relative">
                    <Key className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" />
                    <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all disabled:bg-gray-100 disabled:text-gray-400"
                    placeholder="••••••"
                    required
                    disabled={isLocked}
                    />
                </div>
            </div>
            
            <div className="text-left">
                <button 
                    type="button" 
                    onClick={() => setView('forgot')}
                    className="text-sm text-gold-600 hover:text-gold-700 hover:underline"
                    disabled={isLocked}
                >
                    نسيت كلمة المرور؟
                </button>
            </div>

            <button
                type="submit"
                disabled={isLocked}
                className="w-full bg-gray-900 text-white py-3 rounded-lg font-bold hover:bg-gold-600 transition-colors shadow-md hover:shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed flex justify-center items-center gap-2"
            >
                {isLocked ? `انتظر (${lockoutTimer})` : 'دخول آمن'}
            </button>
            </form>
        ) : (
            <form onSubmit={handleResetPassword} className="space-y-5">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">اسم المستخدم</label>
                    <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                    placeholder="أدخل اسم المستخدم الخاص بك"
                    required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">عبارة الاسترداد السرية</label>
                    <input
                    type="text"
                    value={recoveryPhrase}
                    onChange={(e) => setRecoveryPhrase(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                    placeholder="مثال: my-secret-key"
                    required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور الجديدة</label>
                    <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                    placeholder="••••••"
                    required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-gold-500 text-white py-3 rounded-lg font-bold hover:bg-gold-600 transition-colors shadow-md"
                >
                    تغيير كلمة المرور
                </button>

                <button 
                    type="button"
                    onClick={() => setView('login')}
                    className="w-full flex items-center justify-center gap-2 text-gray-500 hover:text-gray-900 py-2"
                >
                    <ArrowLeft className="w-4 h-4" />
                    العودة لتسجيل الدخول
                </button>
            </form>
        )}
        
        {view === 'login' && !isLocked && (
             <div className="mt-6 text-center pt-6 border-t border-gray-100">
                <div className="flex items-center justify-center gap-2 text-xs text-green-600 bg-green-50 py-1 px-3 rounded-full mx-auto w-fit">
                    <ShieldCheck className="w-3 h-3" /> اتصالك محمي ومشفر
                </div>
             </div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
