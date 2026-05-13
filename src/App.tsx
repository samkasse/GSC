import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './lib/AuthContext';
import { LanguageProvider, useLanguage } from './lib/LanguageContext';
import Layout from './components/Layout';
import LanguageSelect from './pages/LanguageSelect';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import FarmerView from './pages/FarmerView';
import ProcessorView from './pages/ProcessorView';
import WarehouseView from './pages/WarehouseView';
import BuyerView from './pages/BuyerView';
import Explorer from './pages/Explorer';
import MarketPrices from './pages/MarketPrices';
import Gallery from './pages/Gallery';
import Locations from './pages/Locations';
import Legal from './pages/Legal';

function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function LanguageGate({ children }: { children: React.ReactNode }) {
  const { language } = useLanguage();
  if (!language) {
    return <Navigate to="/language" replace />;
  }
  return <>{children}</>;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/language" element={<LanguageSelect />} />
      <Route path="/login" element={<LanguageGate><Login /></LanguageGate>} />
      <Route path="/" element={<LanguageGate><ProtectedRoute><Layout /></ProtectedRoute></LanguageGate>}>
        <Route index element={<Dashboard />} />
        <Route path="farmer" element={<ProtectedRoute allowedRoles={['FARMER']}><FarmerView /></ProtectedRoute>} />
        <Route path="processor" element={<ProtectedRoute allowedRoles={['PROCESSOR']}><ProcessorView /></ProtectedRoute>} />
        <Route path="warehouse" element={<ProtectedRoute allowedRoles={['WAREHOUSE']}><WarehouseView /></ProtectedRoute>} />
        <Route path="buyer" element={<ProtectedRoute allowedRoles={['BUYER']}><BuyerView /></ProtectedRoute>} />
        <Route path="explorer" element={<Explorer />} />
        <Route path="market" element={<MarketPrices />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="locations" element={<Locations />} />
        <Route path="legal" element={<Legal />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <AppRoutes />
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}
