import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, blockchain } from './blockchain';

interface AuthContextType {
  user: User | null;
  login: (userId: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUserId = localStorage.getItem('current_user_id');
    if (storedUserId) {
      const foundUser = blockchain.getUser(storedUserId);
      if (foundUser) setUser(foundUser);
    }
  }, []);

  const login = (userId: string) => {
    const foundUser = blockchain.getUser(userId);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('current_user_id', userId);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('current_user_id');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
