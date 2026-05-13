import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'fr' | 'zh' | 'es' | 'sw';

interface LanguageContextType {
  language: Language | null;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.dashboard': 'Dashboard',
    'nav.farmer': 'Farmer Portal',
    'nav.processor': 'Processing',
    'nav.warehouse': 'Warehouse',
    'nav.buyer': 'Marketplace',
    'nav.market': 'Market Prices',
    'nav.explorer': 'Block Explorer',
    'nav.gallery': 'Gallery',
    'nav.locations': 'Maps & Directions',
    'nav.legal': 'Legal & Privacy',
    'nav.logout': 'Sign out',
    'app.title': 'Gorilla Summit Coffee',
    'login.select': 'Select Your Portal',
    'login.desc': 'Choose your role in the supply chain to continue.',
    'legal.agree': 'I agree to the Terms of Service and Privacy Policy',
    'legal.read': 'Read Legal Terms',
    'legal.must_agree': 'Please accept terms to continue',
  },
  fr: {
    'nav.dashboard': 'Tableau de bord',
    'nav.farmer': 'Portail Agriculteur',
    'nav.processor': 'Traitement',
    'nav.warehouse': 'Entrepôt',
    'nav.buyer': 'Marché',
    'nav.market': 'Prix du Marché',
    'nav.explorer': 'Explorateur de Blocs',
    'nav.gallery': 'Galerie',
    'nav.locations': 'Cartes et Itinéraires',
    'nav.legal': 'Mentions Légales',
    'nav.logout': 'Se déconnecter',
    'app.title': 'Café Gorilla Summit',
    'login.select': 'Sélectionnez votre portail',
    'login.desc': 'Choisissez votre rôle dans la chaîne d\'approvisionnement.',
    'legal.agree': 'J\'accepte les conditions d\'utilisation et la politique de confidentialité',
    'legal.read': 'Lire les mentions légales',
    'legal.must_agree': 'Veuillez accepter les conditions pour continuer',
  },
  zh: {
    'nav.dashboard': '仪表板',
    'nav.farmer': '农民门户',
    'nav.processor': '加工',
    'nav.warehouse': '仓库',
    'nav.buyer': '市场',
    'nav.market': '市场价格',
    'nav.explorer': '区块浏览器',
    'nav.gallery': '画廊',
    'nav.locations': '地图与路线',
    'nav.legal': '法律与隐私',
    'nav.logout': '登出',
    'app.title': '大猩猩峰咖啡',
    'login.select': '选择您的门户',
    'login.desc': '选择您在供应链中的角色以继续。',
    'legal.agree': '我同意服务条款和隐私政策',
    'legal.read': '阅读法律条款',
    'legal.must_agree': '请接受条款以继续',
  },
  es: {
    'nav.dashboard': 'Panel',
    'nav.farmer': 'Portal del Agricultor',
    'nav.processor': 'Procesamiento',
    'nav.warehouse': 'Almacén',
    'nav.buyer': 'Mercado',
    'nav.market': 'Precios del Mercado',
    'nav.explorer': 'Explorador de Bloques',
    'nav.gallery': 'Galería',
    'nav.locations': 'Mapas y Direcciones',
    'nav.legal': 'Legal y Privacidad',
    'nav.logout': 'Cerrar sesión',
    'app.title': 'Café Gorilla Summit',
    'login.select': 'Seleccione su portal',
    'login.desc': 'Elija su rol en la cadena de suministro para continuar.',
    'legal.agree': 'Acepto los Términos de servicio y la Política de privacidad',
    'legal.read': 'Leer términos legales',
    'legal.must_agree': 'Por favor acepte los términos para continuar',
  },
  sw: {
    'nav.dashboard': 'Dashibodi',
    'nav.farmer': 'Lango la Mkulima',
    'nav.processor': 'Usindikaji',
    'nav.warehouse': 'Ghala',
    'nav.buyer': 'Soko',
    'nav.market': 'Bei za Soko',
    'nav.explorer': 'Kichunguzi cha Kizuizi',
    'nav.gallery': 'Matunzio',
    'nav.locations': 'Ramani na Maelekezo',
    'nav.legal': 'Sheria na Faragha',
    'nav.logout': 'Toka',
    'app.title': 'Kahawa ya Gorilla Summit',
    'login.select': 'Chagua Lango Lako',
    'login.desc': 'Chagua jukumu lako katika mnyororo wa usambazaji ili kuendelea.',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('app_language') as Language;
    if (stored) setLanguageState(stored);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('app_language', lang);
  };

  const t = (key: string) => {
    if (!language) return key;
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
