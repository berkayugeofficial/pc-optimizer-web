'use client'

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';

export default function Navbar() {
  const { user, userData, logout } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <>
      <nav className="navbar container">
        <div className="logo"><span className="text-neon-green">PC</span> Optimizer <span className="text-neon-red">PRO</span></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <a href="#features">Özellikler</a>
          <a href="#pricing">Fiyatlandırma</a>
          
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ color: '#00ff88', fontSize: '0.9rem' }}>
                Hoş Geldiniz, {userData?.first_name || user.email}
              </span>
              <button onClick={logout} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.9rem' }}>
                Çıkış Yap
              </button>
            </div>
          ) : (
            <button onClick={() => setIsAuthModalOpen(true)} className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              Giriş Yap / Kayıt Ol
            </button>
          )}
        </div>
      </nav>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </>
  );
}
