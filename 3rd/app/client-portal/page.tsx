'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LoginForm from './LoginForm';
import Dashboard from './Dashboard';

export default function ClientPortalPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  const handleLogin = (email: string) => {
    setIsLoggedIn(true);
    setUser({
      name: email === 'admin@gmail.com' ? 'John Smith' : 'Sarah Johnson',
      email: email
    });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {!isLoggedIn ? (
        <LoginForm onLogin={handleLogin} />
      ) : (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
      
      <Footer />
    </div>
  );
}