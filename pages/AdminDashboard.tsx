
import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Sparkles, Users, Package, X, Save, Settings, Facebook, Instagram, CreditCard, Phone, MessageCircle, UserCog, Key, Shield, AlertTriangle } from 'lucide-react';
import { Product, Category, User, SiteSettings } from '../types';
import { StorageService } from '../services/storage';
import { GeminiService } from '../services/gemini';

interface AdminDashboardProps {
  currentUser: User;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState<'products' | 'users' | 'settings' | 'profile'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(StorageService.getSettings());
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Delete Confirmation State
  const [deleteConfirmation, setDeleteConfirmation] = useState<{ type: 'product' | 'user', id: string, name: string } | null>(null);
  
  // Product Form
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    category: Category.SOFA,
    imageUrl: 'https://picsum.photos/800/600',
    isolatedImageUrl: '',
    isFeatured: false,
  });

  // User Form
  const [userForm, setUserForm] = useState<Partial<User>>({
      username: '',
      password: '',
      name: '',
      role: 'admin'
  });

  // Profile Form
  const [profileForm, setProfileForm] = useState({
      username: currentUser.username,
      name: currentUser.name,
      password: currentUser.password,
      recoveryPhrase: currentUser.recoveryPhrase || ''
  });

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    setProducts(StorageService.getProducts());
    setUsers(StorageService.getUsers());
    setSettingsForm(StorageService.getSettings());
  };

  // Product Handlers
  const handleOpenProductModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setProductForm(product);
    } else {
      setEditingProduct(null);
      setProductForm({
        name: '',
        description: '',
        price: 0,
        category: Category.SOFA,
        imageUrl: 'https://picsum.photos/800/600',
        isolatedImageUrl: '',
        isFeatured: false,
      });
    }
    setIsModalOpen(true);
  };

  const confirmDeleteProduct = (product: Product) => {
      setDeleteConfirmation({ type: 'product', id: product.id, name: product.name });
  };

  const confirmDeleteUser = (user: User) => {
      setDeleteConfirmation({ type: 'user', id: user.id, name: user.name });
  };

  const executeDelete = () => {
      if (!deleteConfirmation) return;
      
      if (deleteConfirmation.type === 'product') {
          StorageService.deleteProduct(deleteConfirmation.id);
      } else {
          StorageService.deleteUser(deleteConfirmation.id);
      }
      
      refreshData();
      setDeleteConfirmation(null);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct: Product = {
      id: editingProduct ? editingProduct.id : Date.now().toString(),
      name: productForm.name!,
      description: productForm.description!,
      price: Number(productForm.price),
      category: productForm.category as Category,
      imageUrl: productForm.imageUrl!,
      isolatedImageUrl: productForm.isolatedImageUrl,
      isFeatured: productForm.isFeatured,
    };
    StorageService.saveProduct(newProduct);
    setIsModalOpen(false);
    refreshData();
  };

  const handleGenerateDescription = async () => {
    if (!productForm.name || !productForm.category) {
      alert('الرجاء إدخال اسم المنتج والقسم أولاً');
      return;
    }
    setIsGenerating(true);
    const desc = await GeminiService.generateDescription(productForm.name, productForm.category);
    setProductForm(prev => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  // User Handlers
  const handleOpenUserModal = () => {
      setUserForm({
        username: '',
        password: '',
        name: '',
        role: 'admin'
      });
      setIsUserModalOpen(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
      e.preventDefault();
      const newUser: User = {
          id: Date.now().toString(),
          username: userForm.username!,
          password: userForm.password!,
          name: userForm.name!,
          role: 'admin' // Force generic admin role
      };
      StorageService.saveUser(newUser);
      setIsUserModalOpen(false);
      refreshData();
  };

  // Settings Handler
  const handleSaveSettings = (e: React.FormEvent) => {
      e.preventDefault();
      StorageService.saveSettings(settingsForm);
      alert('تم حفظ الإعدادات بنجاح');
      refreshData();
  };

  // Profile Handler
  const handleUpdateProfile = (e: React.FormEvent) => {
      e.preventDefault();
      if(window.confirm('هل أنت متأكد من تحديث بيانات الدخول الخاصة بك؟ سيطلب منك تسجيل الدخول مرة أخرى.')) {
          const updatedUser: User = {
              ...currentUser,
              name: profileForm.name,
              username: profileForm.username,
              password: profileForm.password,
              recoveryPhrase: profileForm.recoveryPhrase
          };
          StorageService.saveUser(updatedUser);
          // Update session in local storage to reflect changes partially, but best to logout
          localStorage.setItem('decori_session', JSON.stringify(updatedUser));
          alert('تم تحديث البيانات بنجاح.');
          window.location.reload(); // Reload to force re-auth or UI update
      }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
            <h1 className="text-3xl font-bold text-gray-900">لوحة التحكم</h1>
            <p className="text-gray-500">مرحباً {currentUser.name}، أنت {currentUser.role === 'superadmin' ? 'المدير العام' : 'مسؤول'}</p>
        </div>
        <div className="flex bg-white rounded-lg shadow-sm p-1 overflow-x-auto">
            <button 
                onClick={() => setActiveTab('products')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'products' ? 'bg-gold-100 text-gold-700' : 'text-gray-500 hover:text-gray-900'}`}
            >
                <div className="flex items-center gap-2"><Package className="w-4 h-4"/> المنتجات</div>
            </button>
             <button 
                onClick={() => setActiveTab('settings')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'settings' ? 'bg-gold-100 text-gold-700' : 'text-gray-500 hover:text-gray-900'}`}
            >
                <div className="flex items-center gap-2"><Settings className="w-4 h-4"/> إعدادات الموقع</div>
            </button>
            {currentUser.role === 'superadmin' && (
                <>
                <button 
                    onClick={() => setActiveTab('users')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'users' ? 'bg-gold-100 text-gold-700' : 'text-gray-500 hover:text-gray-900'}`}
                >
                     <div className="flex items-center gap-2"><Users className="w-4 h-4"/> المستخدمين</div>
                </button>
                 <button 
                    onClick={() => setActiveTab('profile')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'profile' ? 'bg-gold-100 text-gold-700' : 'text-gray-500 hover:text-gray-900'}`}
                >
                     <div className="flex items-center gap-2"><UserCog className="w-4 h-4"/> حسابي</div>
                </button>
                </>
            )}
        </div>
      </div>

      {/* PRODUCTS TAB */}
      {activeTab === 'products' && (
        <div>
            <div className="flex justify-end mb-6">
                <button 
                    onClick={() => handleOpenProductModal()}
                    className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gold-600 transition-colors"
                >
                    <Plus className="w-4 h-4" /> إضافة منتج جديد
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">المنتج</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">القسم</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">السعر</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">مميز</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">إجراءات</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0 h-10 w-10">
                                            <img className="h-10 w-10 rounded-md object-cover" src={product.imageUrl} alt="" />
                                        </div>
                                        <div className="mr-4">
                                            <div className="text-sm font-medium text-gray-900">{product.name}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.category}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.price} ر.س</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    {product.isFeatured ? (
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">نعم</span>
                                    ) : (
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">لا</span>
                                    )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex gap-3">
                                    <button onClick={() => handleOpenProductModal(product)} className="text-indigo-600 hover:text-indigo-900"><Edit className="w-4 h-4"/></button>
                                    <button onClick={() => confirmDeleteProduct(product)} className="text-red-600 hover:text-red-900"><Trash2 className="w-4 h-4"/></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      )}
      
      {/* SETTINGS TAB */}
      {activeTab === 'settings' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-3xl mx-auto">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-gold-500" /> تخصيص الصفحة الرئيسية والمعلومات
              </h2>
              <form onSubmit={handleSaveSettings} className="space-y-8">
                  {/* Hero Section */}
                  <div className="space-y-4">
                      <h3 className="font-bold text-gray-800 border-b pb-2">صورة الواجهة والعناوين</h3>
                      <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">رابط الصورة الرئيسية (Hero Image)</label>
                          <input 
                              type="text" required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                              value={settingsForm.heroImageUrl}
                              onChange={(e) => setSettingsForm({...settingsForm, heroImageUrl: e.target.value})}
                              placeholder="https://..."
                          />
                          <div className="mt-2 relative h-48 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                              {settingsForm.heroImageUrl && <img src={settingsForm.heroImageUrl} className="w-full h-full object-cover opacity-75" alt="Preview" />}
                              <div className="absolute inset-0 flex items-center justify-center text-gray-500 pointer-events-none">
                                  {!settingsForm.heroImageUrl && <span>معاينة الصورة</span>}
                              </div>
                          </div>
                      </div>
                      
                      <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">العنوان الرئيسي (Big Title)</label>
                          <input 
                              type="text" required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none font-serif text-lg"
                              value={settingsForm.heroTitle}
                              onChange={(e) => setSettingsForm({...settingsForm, heroTitle: e.target.value})}
                          />
                      </div>

                      <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">الوصف الفرعي (Subtitle)</label>
                          <textarea 
                              required rows={3}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                              value={settingsForm.heroSubtitle}
                              onChange={(e) => setSettingsForm({...settingsForm, heroSubtitle: e.target.value})}
                          ></textarea>
                      </div>
                  </div>

                  {/* About Section */}
                   <div className="space-y-4">
                      <h3 className="font-bold text-gray-800 border-b pb-2">من نحن (النص أسفل الصفحة)</h3>
                      <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">العنوان (مثال: مرحباً بكم)</label>
                          <input 
                              type="text" required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                              value={settingsForm.aboutTitle}
                              onChange={(e) => setSettingsForm({...settingsForm, aboutTitle: e.target.value})}
                          />
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">النص التفصيلي (بين الأسطر)</label>
                          <textarea 
                              required rows={5}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                              value={settingsForm.aboutText}
                              onChange={(e) => setSettingsForm({...settingsForm, aboutText: e.target.value})}
                          ></textarea>
                      </div>
                  </div>

                  {/* Contact & Social */}
                  <div className="space-y-4">
                      <h3 className="font-bold text-gray-800 border-b pb-2 flex items-center gap-2">
                          <Phone className="w-5 h-5"/> التواصل والسوشيال ميديا
                      </h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <div>
                               <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2"><Phone className="w-4 h-4"/> رقم الهاتف</label>
                               <input 
                                  type="text"
                                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                                  value={settingsForm.phoneNumber}
                                  onChange={(e) => setSettingsForm({...settingsForm, phoneNumber: e.target.value})}
                               />
                           </div>
                           <div>
                               <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2"><MessageCircle className="w-4 h-4"/> رقم الواتساب (مع مقدمة الدولة)</label>
                               <input 
                                  type="text"
                                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                                  value={settingsForm.socialWhatsapp}
                                  onChange={(e) => setSettingsForm({...settingsForm, socialWhatsapp: e.target.value})}
                                  placeholder="962777..."
                               />
                           </div>
                           <div>
                               <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2"><Instagram className="w-4 h-4"/> رابط Instagram</label>
                               <input 
                                  type="text"
                                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                                  value={settingsForm.socialInstagram}
                                  onChange={(e) => setSettingsForm({...settingsForm, socialInstagram: e.target.value})}
                               />
                           </div>
                           <div>
                               <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2"><Facebook className="w-4 h-4"/> رابط Facebook</label>
                               <input 
                                  type="text"
                                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                                  value={settingsForm.socialFacebook}
                                  onChange={(e) => setSettingsForm({...settingsForm, socialFacebook: e.target.value})}
                               />
                           </div>
                       </div>
                  </div>

                  {/* Payment */}
                  <div className="space-y-4">
                      <h3 className="font-bold text-gray-800 border-b pb-2 flex items-center gap-2">
                          <CreditCard className="w-5 h-5"/> معلومات الدفع والبنك
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <div>
                               <label className="block text-sm font-medium text-gray-700 mb-2">اسم البنك</label>
                               <input 
                                  type="text"
                                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                                  value={settingsForm.paymentBankName}
                                  onChange={(e) => setSettingsForm({...settingsForm, paymentBankName: e.target.value})}
                                  placeholder="مثال: البنك الأهلي"
                               />
                           </div>
                           <div>
                               <label className="block text-sm font-medium text-gray-700 mb-2">رقم الآيبان (IBAN)</label>
                               <input 
                                  type="text"
                                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                                  value={settingsForm.paymentIban}
                                  onChange={(e) => setSettingsForm({...settingsForm, paymentIban: e.target.value})}
                                  placeholder="SA00 0000..."
                               />
                           </div>
                      </div>
                  </div>

                  <div className="flex justify-end pt-6 border-t border-gray-100">
                      <button 
                        type="submit"
                        className="bg-gold-500 text-white px-8 py-3 rounded-lg hover:bg-gold-600 transition-colors flex items-center gap-2 font-bold"
                      >
                          <Save className="w-5 h-5" /> حفظ التغييرات
                      </button>
                  </div>
              </form>
          </div>
      )}

      {/* USERS TAB */}
      {activeTab === 'users' && currentUser.role === 'superadmin' && (
          <div>
              <div className="flex justify-end mb-6">
                <button 
                    onClick={handleOpenUserModal}
                    className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gold-600 transition-colors"
                >
                    <Plus className="w-4 h-4" /> إضافة مسؤول
                </button>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                 <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">الاسم</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">اسم المستخدم</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">الدور</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">إجراءات</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                         {users.map((user) => (
                            <tr key={user.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.username}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                     {user.role === 'superadmin' ? 'المالك' : 'أدمن'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-500">
                                    {user.role !== 'superadmin' && (
                                         <button onClick={() => confirmDeleteUser(user)} className="text-red-600 hover:text-red-900"><Trash2 className="w-4 h-4"/></button>
                                    )}
                                </td>
                            </tr>
                         ))}
                    </tbody>
                 </table>
            </div>
          </div>
      )}

      {/* PROFILE TAB */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-2xl mx-auto">
             <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                <div className="bg-gold-100 p-3 rounded-full">
                    <UserCog className="w-6 h-6 text-gold-600" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-gray-900">إعدادات الحساب والأمان</h2>
                    <p className="text-sm text-gray-500">قم بتحديث بيانات الدخول وعبارة استرداد كلمة المرور الخاصة بك</p>
                </div>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">الاسم المعروض</label>
                        <input 
                            type="text" required 
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                            value={profileForm.name}
                            onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">اسم المستخدم (للدخول)</label>
                        <input 
                            type="text" required 
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                            value={profileForm.username}
                            onChange={(e) => setProfileForm({...profileForm, username: e.target.value})}
                        />
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                     <h3 className="text-md font-bold text-gray-900 mb-4 flex items-center gap-2">
                         <Key className="w-4 h-4 text-gray-500" /> الأمان
                     </h3>
                     <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور</label>
                            <input 
                                type="text" required 
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none font-mono"
                                value={profileForm.password}
                                onChange={(e) => setProfileForm({...profileForm, password: e.target.value})}
                            />
                            <p className="text-xs text-gray-400 mt-1">يفضل استخدام أحرف وأرقام</p>
                        </div>
                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                            <label className="block text-sm font-bold text-blue-800 mb-1 flex items-center gap-2">
                                <Shield className="w-4 h-4" /> عبارة الاسترداد السرية
                            </label>
                            <input 
                                type="text" required 
                                className="w-full px-4 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                                value={profileForm.recoveryPhrase}
                                onChange={(e) => setProfileForm({...profileForm, recoveryPhrase: e.target.value})}
                                placeholder="مثال: my-secret-key"
                            />
                            <p className="text-xs text-blue-600 mt-2">
                                <strong>هام جداً:</strong> هذه العبارة هي الطريقة الوحيدة لاستعادة حسابك إذا نسيت كلمة المرور. احفظها في مكان آمن.
                            </p>
                        </div>
                     </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button 
                        type="submit"
                        className="bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gold-600 transition-colors shadow-lg font-bold"
                    >
                        تحديث بياناتي
                    </button>
                </div>
            </form>
        </div>
      )}

      {/* PRODUCT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
                <h2 className="text-xl font-bold text-gray-900">{editingProduct ? 'تعديل منتج' : 'إضافة منتج جديد'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6"/></button>
            </div>
            
            <form onSubmit={handleSaveProduct} className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">رابط الصورة الرئيسية (في الغرفة)</label>
                        <input 
                            type="text" 
                            required 
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                            value={productForm.imageUrl}
                            onChange={(e) => setProductForm({...productForm, imageUrl: e.target.value})}
                        />
                    </div>
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">رابط الصورة المفرغة (خلفية بيضاء)</label>
                        <input 
                            type="text" 
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                            value={productForm.isolatedImageUrl || ''}
                            onChange={(e) => setProductForm({...productForm, isolatedImageUrl: e.target.value})}
                            placeholder="اختياري"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">اسم المنتج</label>
                        <input 
                            type="text" 
                            required 
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                            value={productForm.name}
                            onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                        />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">القسم</label>
                        <select 
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                            value={productForm.category}
                            onChange={(e) => setProductForm({...productForm, category: e.target.value as Category})}
                        >
                            {Object.values(Category).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">السعر (ر.س)</label>
                        <input 
                            type="number" 
                            required 
                            min="0"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                            value={productForm.price}
                            onChange={(e) => setProductForm({...productForm, price: Number(e.target.value)})}
                        />
                    </div>
                     <div className="flex items-center mt-6">
                        <input 
                            type="checkbox" 
                            id="isFeatured"
                            className="w-4 h-4 text-gold-600 border-gray-300 rounded focus:ring-gold-500"
                            checked={productForm.isFeatured}
                            onChange={(e) => setProductForm({...productForm, isFeatured: e.target.checked})}
                        />
                        <label htmlFor="isFeatured" className="mr-2 text-sm font-medium text-gray-700">منتج مميز (يعرض في الرئيسية)</label>
                    </div>
                </div>

                <div className="relative">
                    <div className="flex justify-between items-center mb-1">
                        <label className="block text-sm font-medium text-gray-700">الوصف</label>
                        <button 
                            type="button"
                            onClick={handleGenerateDescription}
                            disabled={isGenerating}
                            className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full flex items-center gap-1 hover:bg-purple-200 transition-colors"
                        >
                            <Sparkles className="w-3 h-3" /> 
                            {isGenerating ? 'جاري الكتابة...' : 'وصف ذكي بالذكاء الاصطناعي'}
                        </button>
                    </div>
                    <textarea 
                        required
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                        value={productForm.description}
                        onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                    ></textarea>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                    <button 
                        type="button" 
                        onClick={() => setIsModalOpen(false)}
                        className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        إلغاء
                    </button>
                    <button 
                        type="submit"
                        className="bg-gold-500 text-white px-6 py-2 rounded-lg hover:bg-gold-600 transition-colors flex items-center gap-2"
                    >
                        <Save className="w-4 h-4" /> حفظ
                    </button>
                </div>
            </form>
          </div>
        </div>
      )}

      {/* USER MODAL */}
      {isUserModalOpen && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
             <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">إضافة مسؤول جديد</h2>
                <button onClick={() => setIsUserModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X className="w-6 h-6"/></button>
            </div>
             <form onSubmit={handleSaveUser} className="p-6 space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
                    <input 
                        type="text" required 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                        value={userForm.name}
                        onChange={(e) => setUserForm({...userForm, name: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">اسم المستخدم</label>
                    <input 
                        type="text" required 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                        value={userForm.username}
                        onChange={(e) => setUserForm({...userForm, username: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور</label>
                    <input 
                        type="password" required 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none"
                        value={userForm.password}
                        onChange={(e) => setUserForm({...userForm, password: e.target.value})}
                    />
                </div>
                 <div className="flex justify-end gap-3 pt-4">
                    <button type="button" onClick={() => setIsUserModalOpen(false)} className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">إلغاء</button>
                    <button type="submit" className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gold-600">إضافة</button>
                </div>
             </form>
          </div>
         </div>
      )}

      {/* SECURE DELETE MODAL (CUSTOM HIGH PRECISION) */}
      {deleteConfirmation && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="bg-red-50 p-6 flex flex-col items-center text-center border-b border-red-100">
                    <div className="bg-red-100 p-3 rounded-full mb-4">
                        <AlertTriangle className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">هل أنت متأكد؟</h3>
                    <p className="text-sm text-gray-600">
                        أنت على وشك حذف {deleteConfirmation.type === 'product' ? 'المنتج' : 'المستخدم'}: <br/>
                        <span className="font-bold text-gray-900 block mt-1 text-lg">"{deleteConfirmation.name}"</span>
                    </p>
                </div>
                <div className="p-6 bg-white text-center">
                    <p className="text-xs text-gray-500 mb-6">لا يمكن التراجع عن هذا الإجراء. سيتم حذف البيانات نهائياً من النظام.</p>
                    <div className="flex gap-3">
                        <button 
                            onClick={() => setDeleteConfirmation(null)}
                            className="flex-1 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                        >
                            إلغاء الأمر
                        </button>
                        <button 
                            onClick={executeDelete}
                            className="flex-1 py-2.5 bg-red-600 rounded-lg text-white font-bold hover:bg-red-700 shadow-lg transition-colors flex items-center justify-center gap-2"
                        >
                            <Trash2 className="w-4 h-4" />
                            نعم، احذف
                        </button>
                    </div>
                </div>
            </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
