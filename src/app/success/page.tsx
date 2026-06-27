'use client'

import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function SuccessPage() {
  const [licenseKey, setLicenseKey] = useState<string>('');
  const { user } = useAuth();

  useEffect(() => {
    // Ödeme başarılı sayfasında, webhook'un simülasyonu olarak bir lisans isteği atıyoruz
    const fetchKey = async () => {
      if (!user) return; // Wait until user is loaded

      try {
        const res = await fetch('/api/webhook', { 
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ user_id: user.id })
        });
        const data = await res.json();
        if (data.licenseKey) {
          setLicenseKey(data.licenseKey);
        }
      } catch (e) {
        console.error(e);
      }
    };
    fetchKey();
  }, [user]);

  return (
    <main style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ textAlign: 'center', background: '#11111a', padding: '50px', borderRadius: '16px', border: '1px solid #00ff88' }}>
        <h1 className="text-neon-green" style={{ fontSize: '3rem', marginBottom: '20px' }}>Ödeme Başarılı!</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: '#8a8a9a' }}>PC Optimizer PRO Ömür Boyu Lisans satın aldığınız için teşekkürler.</p>
        
        <div style={{ background: '#0a0a0f', padding: '20px', borderRadius: '8px', border: '1px solid #1c2233', display: 'inline-block' }}>
          <p style={{ fontSize: '0.9rem', color: '#8a8a9a', marginBottom: '5px' }}>LİSANS ANAHTARINIZ</p>
          <p style={{ fontFamily: 'monospace', fontSize: '1.8rem', fontWeight: 'bold', color: '#fff', letterSpacing: '2px' }}>
            {licenseKey || 'YÜKLENİYOR...'}
          </p>
        </div>
        
        <p style={{ marginTop: '30px', fontSize: '0.9rem', color: '#8a8a9a' }}>
          Bu anahtar aynı zamanda e-posta adresinize de gönderilmiştir.
          <br/>
          Uygulamayı açıp sağ taraftaki bölüme kodunuzu girerek PRO sürüme geçebilirsiniz.
        </p>
      </div>
    </main>
  );
}
