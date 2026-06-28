'use client'

import { useState, useEffect } from 'react';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Çerez onayı daha önce verilmiş mi kontrol et
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      width: '100%',
      backgroundColor: 'rgba(10, 10, 15, 0.95)',
      borderTop: '1px solid #1c2233',
      padding: '15px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 9999,
      boxShadow: '0 -5px 20px rgba(0,0,0,0.5)',
      flexWrap: 'wrap',
      gap: '15px'
    }}>
      <div style={{ flex: '1', minWidth: '300px', fontSize: '14px', color: '#ccc' }}>
        Sitemizde, size daha iyi bir deneyim sunabilmek ve trafiğimizi analiz edebilmek için çerezler (cookies) kullanılmaktadır. 
        Sitemizi kullanmaya devam ederek çerez politikamızı ve <a href="/gizlilik-politikasi" style={{ color: '#00ff88', textDecoration: 'underline' }}>Gizlilik Politikamızı</a> kabul etmiş olursunuz.
      </div>
      <button 
        onClick={handleAccept}
        style={{
          backgroundColor: '#00ff88',
          color: '#000',
          border: 'none',
          padding: '10px 25px',
          borderRadius: '5px',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'transform 0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'none'}
      >
        Kabul Et
      </button>
    </div>
  );
}
