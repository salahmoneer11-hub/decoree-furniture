
import { Product, Category, User, SiteSettings } from '../types';

const PRODUCTS_KEY = 'decori_products';
const USERS_KEY = 'decori_users';
const SETTINGS_KEY = 'decori_settings';

// Initial Data Seeding based on the Catalog
const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'dallas-set',
    name: 'طقم كنب دالاس (Dallas)',
    description: 'طقم دالاس يضفي توازناً راقياً على مساحات المعيشة الحديثة بخطوطه الجمالية وتفاصيله العملية. تمتزج النغمات الدافئة للخشب الأسود مع الانحناءات الناعمة لتخلق صورة ظلية خالدة. صناعة مصرية فاخرة بتصميم إيطالي يجمع بين الأناقة الطبيعية والتخزين العملي.',
    price: 12500,
    category: Category.SOFA,
    imageUrl: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=800&auto=format&fit=crop',
    isolatedImageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop', // Placeholder for isolated
    isFeatured: true,
  },
  {
    id: 'lehaf-set',
    name: 'طقم كنب لحاف (Lehaf)',
    description: 'يجمع طقم "لحاف" بين الشكل الحديث والدفء الطبيعي للخشب. تفاصيل الكنب، وخطوط السطح الناعمة، ولوحة الألوان الراقية تجلب أناقة خالدة لأي مساحة معيشة. يجمع بين الأسلوب والبساطة والراحة. استيراد مصر بتصميم إيطالي عصري.',
    price: 14000,
    category: Category.SOFA,
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop',
    isolatedImageUrl: 'https://plus.unsplash.com/premium_photo-1661765778256-169bf5e561a6?q=80&w=800&auto=format&fit=crop',
    isFeatured: true,
  },
  {
    id: 'new-paris',
    name: 'طقم نيو باريس (New Paris)',
    description: 'تصميم صُنع للحياة. طقم نيو باريس يتميز بالانحناءات الجريئة والقماش الفاخر. يضفي لمسة فنية على الغرفة مع كراسي مميزة بنقشات عصرية. تصميم إيطالي مستورد بجودة عالية.',
    price: 16500,
    category: Category.SALON,
    imageUrl: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=800&auto=format&fit=crop',
    isolatedImageUrl: 'https://images.unsplash.com/photo-1519947486511-46149fa0a254?q=80&w=800&auto=format&fit=crop',
    isFeatured: true,
  },
  {
    id: 'konooz-corner',
    name: 'كورنر كنوز (Konooz)',
    description: 'مع تصميمه الراقي للزاوية، والكراسي المريحة، والحرفية الدقيقة، يضيف "كنوز" لمسة عصرية لطقم الزاوية الخاص بك. يجمع بين الأناقة والراحة للاستخدام اليومي والتجمعات الخاصة. ألوان فاتحة وتصميم مريح.',
    price: 9800,
    category: Category.SOFA,
    imageUrl: 'https://images.unsplash.com/photo-1550226891-ef816aed4a98?q=80&w=800&auto=format&fit=crop',
    isolatedImageUrl: 'https://images.unsplash.com/photo-1634643836960-c345b3c3e998?q=80&w=800&auto=format&fit=crop',
    isFeatured: false,
  },
  {
    id: 'mofedaa-set',
    name: 'طقم مفيدة (Mofedaa)',
    description: 'يمزج طقم "مفيدة" بين الأناقة الطبيعية للخشب وخطوط التصميم الحديث، مما يمنح مساحة المعيشة الخاصة بك هوية راقية. مع مجموعته الواسعة وتفاصيله المتناغمة، يوفر الأسلوب والراحة. استيراد فاخر.',
    price: 13200,
    category: Category.SOFA,
    imageUrl: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=800&auto=format&fit=crop',
    isolatedImageUrl: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=800&auto=format&fit=crop',
    isFeatured: false,
  },
  {
    id: 'juba-set',
    name: 'طقم جوبا (Juba)',
    description: 'عندما يلتقي التصميم بالحياة اليومية. صمم طقم "جوبا" ليكون محور المساحات الحديثة بخطوطه النظيفة وتفاصيل القماش الراقية. أناقة البني الممزوجة بسطح جلدي تجلب القوة والرقي لديكور منزلك. توازن مثالي بين الوظيفة والجمال.',
    price: 11500,
    category: Category.SALON,
    imageUrl: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=800&auto=format&fit=crop',
    isolatedImageUrl: 'https://images.unsplash.com/photo-1579656381226-5fc702697813?q=80&w=800&auto=format&fit=crop',
    isFeatured: false,
  },
  {
    id: 'seyor-set',
    name: 'طقم سيور (Seyor)',
    description: 'طقم سيور يمثل قمة الحداثة مع وسائد بنقوش مميزة وتصميم مريح جداً. مثالي للمساحات الواسعة والمطلة. هيكل متين وتنجيد فاخر يضمن لك الاستدامة والراحة.',
    price: 15000,
    category: Category.SOFA,
    imageUrl: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=800&auto=format&fit=crop',
    isolatedImageUrl: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=800&auto=format&fit=crop',
    isFeatured: true,
  }
];

const INITIAL_USERS: User[] = [
  {
    id: 'admin1',
    username: 'admin',
    password: '123', // Demo password
    role: 'superadmin',
    name: 'المالك',
    recoveryPhrase: 'my-secret-key' // Default recovery phrase
  }
];

const DEFAULT_SETTINGS: SiteSettings = {
  heroImageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop',
  heroTitle: 'بيتك هو بيتنا الثاني',
  heroSubtitle: 'منذ عام 1992، نقدم لك أرقى المفروشات المحلية والمستوردة. تصاميم إيطالية وجودة مصرية تلبي كافة احتياجات منزلك من الألف إلى الياء.',
  aboutTitle: 'مرحباً بكم في شركتنا',
  aboutText: 'تأسست شركة ديكوري للمفروشات عام 1992. نحن نعمل في مجال الأثاث المحلي والمستورد (مصري بتصميم إيطالي) والتصميم الداخلي. يمكننا تلبية جميع احتياجات العملاء من الألف إلى الياء.\n\nشعارنا الوحيد هو: بيتك هو بيتنا الثاني.',
  socialInstagram: 'https://instagram.com',
  socialFacebook: 'https://facebook.com',
  socialWhatsapp: '962777282848',
  phoneNumber: '0777 28 28 48',
  paymentIban: 'SA00 0000 0000 0000 0000 0000',
  paymentBankName: 'البنك الأهلي'
};

export const StorageService = {
  init: () => {
    if (!localStorage.getItem(PRODUCTS_KEY)) {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS));
    }
    if (!localStorage.getItem(USERS_KEY)) {
      localStorage.setItem(USERS_KEY, JSON.stringify(INITIAL_USERS));
    }
    if (!localStorage.getItem(SETTINGS_KEY)) {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS));
    }
  },

  getProducts: (): Product[] => {
    const data = localStorage.getItem(PRODUCTS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveProduct: (product: Product) => {
    const products = StorageService.getProducts();
    const index = products.findIndex(p => p.id === product.id);
    if (index >= 0) {
      products[index] = product;
    } else {
      products.push(product);
    }
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  },

  deleteProduct: (id: string) => {
    const products = StorageService.getProducts().filter(p => p.id !== id);
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  },

  getUsers: (): User[] => {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveUser: (user: User) => {
    const users = StorageService.getUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index >= 0) {
      users[index] = user;
    } else {
      users.push(user);
    }
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },
  
  deleteUser: (id: string) => {
      const users = StorageService.getUsers().filter(u => u.id !== id);
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  getSettings: (): SiteSettings => {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? JSON.parse(data) : DEFAULT_SETTINGS;
  },

  saveSettings: (settings: SiteSettings) => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }
};

StorageService.init();