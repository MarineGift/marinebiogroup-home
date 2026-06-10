import { useState } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import LoginForm from './components/LoginForm';
import AdminDashboard from './components/AdminDashboard';

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: '"Noto Sans KR", sans-serif' }}>
      <Header />
      <main className="pt-16 pb-16">
        {!isLoggedIn ? (
          <LoginForm onLogin={() => setIsLoggedIn(true)} />
        ) : (
          <AdminDashboard />
        )}
      </main>
      <Footer />
    </div>
  );
}