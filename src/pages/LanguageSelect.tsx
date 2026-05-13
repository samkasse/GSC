import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../lib/LanguageContext';
import Logo from '../components/Logo';
import { CheckCircle2, ShieldAlert } from 'lucide-react';

export default function LanguageSelect() {
  const { setLanguage, t } = useLanguage();
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);
  const [showError, setShowError] = useState(false);

  const languages = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'fr', name: 'French', native: 'Français' },
    { code: 'zh', name: 'Chinese', native: '中文' },
    { code: 'es', name: 'Spanish', native: 'Español' },
    { code: 'sw', name: 'Swahili', native: 'Kiswahili' },
  ];

  const handleSelect = (code: any) => {
    if (!agreed) {
      setShowError(true);
      return;
    }
    setLanguage(code);
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#1E391C] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://static.wixstatic.com/media/b50d80_efbfeaf4252f4f84b3f6a01966669b01~mv2.jpeg"
          alt="Coffee Background"
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="relative sm:mx-auto sm:w-full sm:max-w-md z-10">
        <div className="flex justify-center">
          <div className="bg-[#2C1810] p-4 rounded-2xl shadow-xl">
            <Logo className="w-16 h-16" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-4xl font-light text-white tracking-wide">
          Welcome
        </h2>
        <p className="mt-2 text-center text-stone-300 font-light">
          Please select your preferred language
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white/10 backdrop-blur-md py-8 px-4 shadow-2xl sm:rounded-2xl sm:px-10 border border-white/20">
          <div className="space-y-3">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleSelect(lang.code)}
                className="w-full flex items-center justify-between px-6 py-4 border border-stone-200 shadow-sm text-lg rounded-xl text-black bg-white hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E391C] transition-all duration-300"
              >
                <span className="font-medium">{lang.native}</span>
                <span className="text-sm text-stone-500">{lang.name}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 space-y-4">
            <label className="flex items-start space-x-3 cursor-pointer group">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => {
                    setAgreed(e.target.checked);
                    if (e.target.checked) setShowError(false);
                  }}
                  className="peer h-5 w-5 rounded border-white/30 bg-white/5 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                />
              </div>
              <div className="text-sm text-stone-200 font-light">
                {t('legal.agree')} <Link to="/legal" className="text-amber-400 hover:underline">({t('legal.read')})</Link>
              </div>
            </label>

            {showError && (
              <div className="flex items-center space-x-2 text-red-400 text-sm animate-pulse">
                <ShieldAlert className="w-4 h-4" />
                <span>{t('legal.must_agree')}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
