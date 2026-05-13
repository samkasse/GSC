import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { useLanguage } from '../lib/LanguageContext';
import { blockchain } from '../lib/blockchain';
import { Sprout, Factory, Warehouse, ShoppingCart, Globe, Mail } from 'lucide-react';
import Logo from '../components/Logo';

export default function Login() {
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const users = blockchain.getUsers();

  const handleLogin = (userId: string) => {
    login(userId);
    navigate('/');
  };

  const roles = [
    { id: 'FARMER', name: 'Farmers', icon: Sprout, description: 'Register harvests and track your coffee.', color: 'bg-[#2A4B26]', hover: 'hover:bg-[#1E391C]' },
    { id: 'PROCESSOR', name: 'Processors', icon: Factory, description: 'Manage washing, drying, and milling.', color: 'bg-[#5C3A21]', hover: 'hover:bg-[#3E2716]' },
    { id: 'WAREHOUSE', name: 'Warehouse', icon: Warehouse, description: 'Manage inventory and packaging.', color: 'bg-stone-700', hover: 'hover:bg-stone-800' },
    { id: 'BUYER', name: 'Buyers', icon: ShoppingCart, description: 'Purchase premium specialty coffee.', color: 'bg-[#1E391C]', hover: 'hover:bg-black' },
  ];

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      {/* Hero Section */}
      <div className="relative bg-[#1E391C] py-16 sm:py-24">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://static.wixstatic.com/media/b50d80_efbfeaf4252f4f84b3f6a01966669b01~mv2.jpeg"
            alt="Coffee Farm"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-[#2C1810] p-4 rounded-2xl shadow-xl">
              <Logo className="w-16 h-16" />
            </div>
          </div>
          <h1 className="text-4xl font-light tracking-wide text-white sm:text-5xl lg:text-6xl">
            {t('app.title')}
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl text-emerald-100">
            Transparent, blockchain-verified specialty coffee from the grassroots of Kanungu, Uganda to the world.
          </p>
        </div>
      </div>

      {/* Role Selection */}
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between mb-4">
          <div className="flex space-x-6">
            <a 
              href="https://www.gorillasummitcoffee.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-500 hover:text-emerald-700 flex items-center text-sm font-light transition-colors"
            >
              <Globe className="w-4 h-4 mr-1" />
              Visit official website
            </a>
            <a 
              href="mailto:SamAgabaK@gmail.com"
              className="text-stone-500 hover:text-emerald-700 flex items-center text-sm font-light transition-colors"
            >
              <Mail className="w-4 h-4 mr-1" />
              Contact support
            </a>
          </div>
          <button 
            onClick={() => navigate('/language')}
            className="text-stone-500 hover:text-emerald-700 flex items-center text-sm font-light transition-colors"
          >
            <Globe className="w-4 h-4 mr-1" />
            Change Language
          </button>
        </div>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-medium text-stone-900">{t('login.select')}</h2>
          <p className="mt-4 text-lg text-stone-600 font-light">{t('login.desc')}</p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((role) => {
            // Find the mock user for this role
            const userForRole = users.find(u => u.role === role.id);
            
            return (
              <button
                key={role.id}
                onClick={() => userForRole && handleLogin(userForRole.id)}
                className={`relative group rounded-2xl p-8 text-left transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl ${role.color} ${role.hover}`}
              >
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity"></div>
                <role.icon className="w-12 h-12 text-white mb-6 opacity-90" />
                <h3 className="text-2xl font-bold text-white mb-2">{role.name}</h3>
                <p className="text-white/80 text-sm mb-6">{role.description}</p>
                
                <div className="mt-auto pt-4 border-t border-white/20">
                  <p className="text-xs text-white/60 uppercase tracking-wider font-semibold mb-1">Demo Account</p>
                  <p className="text-sm font-medium text-white truncate">{userForRole?.name}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
