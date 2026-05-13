import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { useLanguage } from '../lib/LanguageContext';
import { LayoutDashboard, Sprout, Factory, Warehouse, ShoppingCart, Search, LogOut, TrendingUp, Image as ImageIcon, ArrowLeft, MapPin, Globe, Shield, Mail } from 'lucide-react';
import { cn } from '../lib/utils';
import Logo from './Logo';

export default function Layout() {
  const { user, logout } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const navigation = [
    { name: t('nav.dashboard'), href: '/', icon: LayoutDashboard },
    { name: t('nav.farmer'), href: '/farmer', icon: Sprout, role: 'FARMER' },
    { name: t('nav.processor'), href: '/processor', icon: Factory, role: 'PROCESSOR' },
    { name: t('nav.warehouse'), href: '/warehouse', icon: Warehouse, role: 'WAREHOUSE' },
    { name: t('nav.buyer'), href: '/buyer', icon: ShoppingCart, role: 'BUYER' },
    { name: t('nav.market'), href: '/market', icon: TrendingUp },
    { name: t('nav.explorer'), href: '/explorer', icon: Search },
    { name: t('nav.gallery'), href: '/gallery', icon: ImageIcon },
    { name: t('nav.locations'), href: '/locations', icon: MapPin },
    { name: t('nav.legal'), href: '/legal', icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-stone-50 flex font-light">
      {/* Sidebar */}
      <div className="w-64 bg-[#1E391C] text-stone-100 flex flex-col">
        <div className="p-6 flex items-center space-x-3 bg-[#2C1810]">
          <div className="bg-white/10 p-1.5 rounded-lg">
            <Logo className="w-8 h-8" />
          </div>
          <span className="text-xl font-medium tracking-wide text-white">{t('app.title')}</span>
        </div>
        
        <div className="px-6 py-4 border-b border-white/10">
          <div className="text-sm text-stone-300/70">Logged in as</div>
          <div className="font-medium truncate text-white">{user?.name}</div>
          <div className="text-xs text-amber-400 mt-1">{user?.role} • {user?.location}</div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          {navigation.map((item) => {
            if (item.role && item.role !== user?.role) return null;
            
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors",
                  isActive 
                    ? "bg-white/10 text-amber-400" 
                    : "text-stone-300/70 hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 space-y-2">
          <a
            href="https://www.gorillasummitcoffee.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-3 px-3 py-2.5 w-full rounded-lg text-emerald-200 hover:bg-white/10 hover:text-white transition-colors border border-emerald-500/20"
          >
            <Globe className="w-5 h-5 flex-shrink-0" />
            <span className="truncate">Official Website</span>
          </a>
          <a
            href="mailto:SamAgabaK@gmail.com"
            className="flex items-center space-x-3 px-3 py-2.5 w-full rounded-lg text-stone-300/70 hover:bg-white/5 hover:text-white transition-colors"
          >
            <Mail className="w-5 h-5 flex-shrink-0" />
            <span className="truncate">Contact Support</span>
          </a>
          <button
            onClick={() => navigate('/language')}
            className="flex items-center space-x-3 px-3 py-2.5 w-full rounded-lg text-stone-300/70 hover:bg-white/5 hover:text-white transition-colors"
          >
            <Globe className="w-5 h-5" />
            <span>Language ({language?.toUpperCase()})</span>
          </button>
          <button
            onClick={logout}
            className="flex items-center space-x-3 px-3 py-2.5 w-full rounded-lg text-stone-300/70 hover:bg-white/5 hover:text-white transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>{t('nav.logout')}</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-stone-200 px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 rounded-full hover:bg-stone-100 text-stone-500 transition-colors"
              title="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-medium text-stone-800 tracking-wide">
              {navigation.find(n => n.href === location.pathname)?.name || t('app.title')}
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-stone-500 font-mono bg-stone-100 px-3 py-1 rounded-full">
              Wallet: {user?.walletAddress}
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
