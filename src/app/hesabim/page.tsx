'use client'

import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../utils/supabase';

export default function AccountPage() {
  const { user, userData, refreshUserData, loading: authLoading } = useAuth();
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  
  const [licenses, setLicenses] = useState<any[]>([]);
  const [licensesLoading, setLicensesLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (userData) {
      setFirstName(userData.first_name || '');
      setLastName(userData.last_name || '');
    }
    if (user) {
      setEmail(user.email || '');
      fetchLicenses();
    }
  }, [user, userData]);

  const fetchLicenses = async () => {
    if (!user) return;
    setLicensesLoading(true);
    const { data, error } = await supabase
      .from('licenses')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
      
    if (!error && data) {
      setLicenses(data);
    }
    setLicensesLoading(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaveLoading(true);
    setMessage('');
    
    try {
      // Profil Güncelleme
      const { error: profileError } = await supabase
        .from('users')
        .update({ first_name: firstName, last_name: lastName })
        .eq('id', user.id);
        
      if (profileError) throw profileError;

      // E-posta Güncelleme (Sadece değişmişse)
      if (email !== user.email) {
        const { error: emailError } = await supabase.auth.updateUser({ email });
        if (emailError) throw emailError;
        setMessage('Bilgileriniz güncellendi. Yeni e-postanızı doğrulamak için gelen kutunuzu kontrol edin.');
      } else {
        setMessage('Bilgileriniz başarıyla güncellendi!');
      }

      await refreshUserData();
    } catch (error: any) {
      setMessage('Hata: ' + error.message);
    }
    
    setSaveLoading(false);
  };

  if (authLoading) return <div style={{ padding: '150px 20px', textAlign: 'center', color: '#00ff88' }}>Yükleniyor...</div>;

  if (!user) {
    if (typeof window !== 'undefined') window.location.href = '/';
    return null;
  }

  return (
    <main className="container" style={{ padding: '120px 20px', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '40px', color: '#fff' }}>
        Kullanıcı <span className="text-neon-cyan">Panelim</span>
      </h1>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
        
        {/* Sol Sütun: Profil Bilgileri */}
        <div style={{ flex: '1', minWidth: '300px', background: '#11111a', padding: '30px', borderRadius: '12px', border: '1px solid #1c2233' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '25px', color: '#00ff88', borderBottom: '1px solid #1c2233', paddingBottom: '10px' }}>
            Hesap Bilgileri
          </h2>
          
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: '#888', fontSize: '0.9rem' }}>Adınız</label>
              <input 
                type="text" 
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                style={{ width: '100%', padding: '12px', background: '#0a0a0f', border: '1px solid #333', borderRadius: '6px', color: '#fff', fontSize: '1rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: '#888', fontSize: '0.9rem' }}>Soyadınız</label>
              <input 
                type="text" 
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                style={{ width: '100%', padding: '12px', background: '#0a0a0f', border: '1px solid #333', borderRadius: '6px', color: '#fff', fontSize: '1rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: '#888', fontSize: '0.9rem' }}>E-Posta Adresiniz</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: '100%', padding: '12px', background: '#0a0a0f', border: '1px solid #333', borderRadius: '6px', color: '#fff', fontSize: '1rem' }}
              />
            </div>
            
            <button 
              type="submit" 
              disabled={saveLoading}
              className="btn btn-primary"
              style={{ padding: '12px', marginTop: '10px', fontSize: '1rem' }}
            >
              {saveLoading ? 'Güncelleniyor...' : 'Bilgileri Kaydet'}
            </button>

            {message && (
              <div style={{ marginTop: '15px', padding: '10px', background: message.includes('Hata') ? 'rgba(255,0,0,0.1)' : 'rgba(0,255,136,0.1)', color: message.includes('Hata') ? '#ff4444' : '#00ff88', borderRadius: '6px', fontSize: '0.9rem' }}>
                {message}
              </div>
            )}
          </form>
        </div>

        {/* Sağ Sütun: Lisanslarım */}
        <div style={{ flex: '1', minWidth: '300px', background: '#11111a', padding: '30px', borderRadius: '12px', border: '1px solid #1c2233' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '25px', color: '#ffb700', borderBottom: '1px solid #1c2233', paddingBottom: '10px' }}>
            Lisanslarım (Geçmiş Satın Alımlar)
          </h2>
          
          {licensesLoading ? (
            <div style={{ color: '#888' }}>Lisanslarınız yükleniyor...</div>
          ) : licenses.length === 0 ? (
            <div style={{ background: '#0a0a0f', padding: '20px', borderRadius: '8px', border: '1px solid #333', textAlign: 'center' }}>
              <p style={{ color: '#888', marginBottom: '15px' }}>Henüz aktif bir PC Optimizer PRO lisansınız bulunmuyor.</p>
              <a href="/#pricing" className="btn btn-secondary" style={{ display: 'inline-block', fontSize: '0.9rem', padding: '8px 16px' }}>
                Hemen Satın Al
              </a>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {licenses.map((lic) => (
                <div key={lic.id} style={{ background: '#0a0a0f', padding: '20px', borderRadius: '8px', border: '1px solid #333', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: '#00ff88' }}></div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{ color: '#ccc', fontSize: '0.85rem' }}>Ömür Boyu VIP Lisans</span>
                    <span style={{ color: '#888', fontSize: '0.8rem' }}>{new Date(lic.created_at).toLocaleDateString('tr-TR')}</span>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <code style={{ flex: '1', background: 'rgba(0, 255, 136, 0.1)', color: '#00ff88', padding: '10px', borderRadius: '4px', border: '1px dashed #00ff88', fontSize: '1.1rem', letterSpacing: '1px', textAlign: 'center' }}>
                      {lic.license_key}
                    </code>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(lic.license_key);
                        alert('Lisans kodu kopyalandı!');
                      }}
                      style={{ background: '#1c2233', color: '#fff', border: 'none', padding: '0 15px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                      Kopyala
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
