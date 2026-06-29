'use client'

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';

import Link from 'next/link';

export default function Navbar() {
  const { user, userData, logout } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <>
      <nav className="navbar container">
        <Link href="/" style={{ textDecoration: 'none', cursor: 'pointer' }}>
          <div className="logo" style={{ transition: 'transform 0.2s', display: 'inline-block' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
            <span className="text-neon-green">PC</span> Optimizer <span className="text-neon-red">PRO</span>
          </div>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <a href="/#features">Özellikler</a>
          <a href="/#pricing">Fiyatlandırma</a>
          <a href="/#reviews">Yorumlar</a>
          <Link href="/blog" style={{ color: '#fff', textDecoration: 'none' }}>Blog</Link>
          <Link href="/indir" style={{ color: '#00ff88', textDecoration: 'none', fontWeight: 'bold' }}>İndir</Link>
          
          {user ? (
            <div 
              style={{ position: 'relative' }}
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', padding: '8px 12px', background: 'rgba(0, 255, 136, 0.1)', borderRadius: '8px', border: '1px solid rgba(0, 255, 136, 0.2)' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#00ff88', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontWeight: 'bold' }}>
                  {(userData?.first_name?.[0] || user.email?.[0] || 'U').toUpperCase()}
                </div>
                <span style={{ color: '#00ff88', fontSize: '0.9rem', fontWeight: 'bold' }}>
                  {userData?.first_name || user.email?.split('@')[0]}
                </span>
                <span style={{ color: '#00ff88', fontSize: '10px' }}>▼</span>
              </div>
              
              {isDropdownOpen && (
                <div style={{ position: 'absolute', top: '100%', right: '0', paddingTop: '10px', zIndex: 100 }}>
                  <div style={{ background: '#11111a', border: '1px solid #1c2233', borderRadius: '8px', width: '200px', boxShadow: '0 10px 30px rgba(0,0,0,0.8)', overflow: 'hidden' }}>
                    <Link href="/hesabim" style={{ display: 'block', padding: '12px 20px', color: '#ccc', textDecoration: 'none', borderBottom: '1px solid #1c2233', transition: 'background 0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = '#1c2233'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                      👤 Hesabım
                    </Link>
                    <div onClick={logout} style={{ display: 'block', padding: '12px 20px', color: '#ff4444', textDecoration: 'none', cursor: 'pointer', transition: 'background 0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255, 68, 68, 0.1)'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                      🚪 Çıkış Yap
                    </div>
                  </div>
                </div>
              )}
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
