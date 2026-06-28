'use client'

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string;
const supabase = createClient(supabaseUrl, supabaseKey);

function generateLicenseKey(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let key = "";
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      key += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    if (i < 3) key += "-";
  }
  return key;
}

export default function AdminKeyGenerator() {
  const { user } = useAuth();
  const [generatedKey, setGeneratedKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleGenerate = async () => {
    if (!user) {
      setError("Lütfen önce kendi admin hesabınızla siteye giriş yapın.");
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');
    
    const newKey = generateLicenseKey();

    try {
      // Supabase'e kaydet (Şimdilik adminin kendi user_id'sine tanımlanır, masaüstü uygulamada herkes kullanabilir)
      const { error: dbError } = await supabase.from('licenses').insert({
        user_id: user.id,
        license_key: newKey,
        status: 'active'
      });

      if (dbError) {
        throw dbError;
      }

      setGeneratedKey(newKey);
      setSuccess('Lisans başarıyla üretildi ve veritabanına kaydedildi!');
    } catch (err: any) {
      setError("Hata: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: '120px 20px', minHeight: '100vh', background: '#0a0a0a', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ background: '#111', border: '1px solid #333', padding: '50px', borderRadius: '15px', maxWidth: '600px', width: '100%', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
        <h1 style={{ color: '#00ff88', marginBottom: '10px', fontSize: '2.5rem' }}>Gizli Admin Paneli</h1>
        <p style={{ color: '#888', marginBottom: '40px' }}>Manuel Lisans Üretici (Key Generator)</p>

        {error && <div style={{ color: '#ff4444', marginBottom: '20px', padding: '10px', background: 'rgba(255,0,0,0.1)', borderRadius: '8px' }}>{error}</div>}
        {success && <div style={{ color: '#00ff88', marginBottom: '20px', padding: '10px', background: 'rgba(0,255,136,0.1)', borderRadius: '8px' }}>{success}</div>}

        {generatedKey && (
          <div style={{ marginBottom: '40px' }}>
            <p style={{ color: '#fff', marginBottom: '10px' }}>Üretilen Yeni Lisansınız:</p>
            <div style={{ 
              background: '#000', 
              padding: '20px', 
              border: '2px dashed #00ff88', 
              borderRadius: '8px',
              fontSize: '2rem',
              fontFamily: 'monospace',
              letterSpacing: '3px',
              color: '#00ff88',
              userSelect: 'all'
            }}>
              {generatedKey}
            </div>
            <p style={{ color: '#666', fontSize: '0.9rem', marginTop: '10px' }}>Masaüstü uygulamasını açıp bu kodu yapıştırarak test edebilirsiniz.</p>
          </div>
        )}

        <button 
          onClick={handleGenerate} 
          disabled={loading || !user}
          className="btn btn-primary"
          style={{ width: '100%', padding: '15px', fontSize: '1.2rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}
        >
          {loading ? 'Üretiliyor...' : 'YENİ LİSANS ÜRET VE KAYDET'}
        </button>

        {!user && (
          <p style={{ color: '#ffb700', marginTop: '20px', fontSize: '0.9rem' }}>
            Uyarı: Lisansı veritabanına yazabilmek için sitenin sağ üst köşesinden hesabınıza giriş yapmış olmanız gereklidir.
          </p>
        )}
      </div>
    </main>
  );
}
