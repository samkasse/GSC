import React from 'react';
import { Shield, FileText, Lock, Globe, ArrowLeft, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../lib/LanguageContext';

export default function Legal() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-stone-50 font-light">
      <header className="bg-white border-b border-stone-200 px-8 py-4 flex items-center space-x-4">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 rounded-full hover:bg-stone-100 text-stone-500 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-medium text-stone-800 tracking-wide">
          {t('nav.legal')}
        </h1>
      </header>

      <main className="max-w-4xl mx-auto p-8 space-y-12">
        <section className="space-y-6">
          <div className="flex items-center space-x-3 text-emerald-800">
            <FileText className="w-6 h-6" />
            <h2 className="text-2xl font-medium tracking-wide">Terms of Service</h2>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 space-y-4 text-stone-600 leading-relaxed">
            <p>Welcome to Gorilla Summit Coffee's Blockchain Supply Chain Platform. By using this application, you agree to the following terms:</p>
            <h3 className="text-lg font-medium text-stone-800 mt-6">1. Blockchain Verification</h3>
            <p>Our platform uses blockchain technology to provide immutable records of coffee provenance. Data entered into the system (harvest dates, weights, processing status) is permanently recorded. Users are responsible for the accuracy of information provided.</p>
            
            <h3 className="text-lg font-medium text-stone-800 mt-6">2. User Roles</h3>
            <p>Access is granted based on specific roles (Farmer, Processor, Warehouse, Buyer). Misuse of these credentials or impersonation is strictly prohibited.</p>
            
            <h3 className="text-lg font-medium text-stone-800 mt-6">3. Transactions</h3>
            <p>Payment processing is handled via Stripe. Gorilla Summit Coffee does not store credit card details on our local servers. Transaction success is recorded on the blockchain for transparency.</p>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center space-x-3 text-emerald-800">
            <Shield className="w-6 h-6" />
            <h2 className="text-2xl font-medium tracking-wide">Data Collection & Privacy Policy</h2>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 space-y-4 text-stone-600 leading-relaxed">
            <p>We take your privacy seriously. Here is how we handle your data:</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-stone-800 font-medium">
                  <Lock className="w-4 h-4 text-emerald-600" />
                  <span>Personal Information</span>
                </div>
                <p className="text-sm">We collect names, contact details, and wallet addresses to facilitate the supply chain process. Identity is verified to ensure the integrity of our specialty coffee.</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-stone-800 font-medium">
                  <Globe className="w-4 h-4 text-emerald-600" />
                  <span>Operational Data</span>
                </div>
                <p className="text-sm">Batch details (location, weight, bean size, photos) are stored to provide full traceability for buyers. This data is the core of our "Bean to Cup" transparency engine.</p>
              </div>
            </div>

            <h3 className="text-lg font-medium text-stone-800 mt-6">Usage of Data</h3>
            <p>Your data is used to:</p>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li>Verify the origin and quality of coffee batches.</li>
              <li>Provide transparency to international buyers.</li>
              <li>Facilitate secure payments and logistics tracking.</li>
              <li>Improve our farming and processing efficiency through data analysis.</li>
            </ul>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center space-x-3 text-emerald-800">
            <Mail className="w-6 h-6" />
            <h2 className="text-2xl font-medium tracking-wide">Contact</h2>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 space-y-4 text-stone-600 leading-relaxed">
            <p>For any legal inquiries or data protection concerns, please contact us at:</p>
            <a href="mailto:SamAgabaK@gmail.com" className="font-medium text-stone-800 hover:text-emerald-700 transition-colors underline decoration-dotted underline-offset-4">
              SamAgabaK@gmail.com
            </a>
          </div>
        </section>

        <footer className="text-center text-stone-400 text-sm py-8">
          Last updated: May 2026 • Gorilla Summit Coffee Legal Department
        </footer>
      </main>
    </div>
  );
}
