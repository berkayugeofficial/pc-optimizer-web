'use client'

import React, { useState, useEffect } from 'react';
import { supabase } from '../../utils/supabase';
import { useRouter } from 'next/navigation';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  // Password constraint checks
  const hasMinLen = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const isValidPassword = hasMinLen && hasUpper && hasLower && hasNumber && hasSpecial;
  const passwordsMatch = password === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!isValidPassword) {
      setError('Lütfen şifre kurallarına uyunuz.');
      setLoading(false);
      return;
    }
    if (!passwordsMatch) {
      setError('Şifreler birbiriyle eşleşmiyor.');
      setLoading(false);
      return;
    }

    const { error: updateError } = await supabase.auth.updateUser({
      password: password
    });

    if (updateError) {
      setError(updateError.message);
    } else {
      setSuccess('Şifreniz başarıyla güncellendi! Ana sayfaya yönlendiriliyorsunuz...');
      setTimeout(() => {
        router.push('/');
      }, 3000);
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050505' }}>
      <div style={{ background: '#0a0a0f', padding: '40px', borderRadius: '12px', border: '1px solid #1c2233', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ textAlign: 'center', color: '#fff', marginBottom: '20px', fontFamily: 'Outfit' }}>Yeni Şifre Belirle</h2>
        
        {error && <div style={{ background: '#ff224422', border: '1px solid #ff2244', color: '#ff2244', padding: '10px', borderRadius: '6px', marginBottom: '15px' }}>{error}</div>}
        {success && <div style={{ background: '#00ff8822', border: '1px solid #00ff88', color: '#00ff88', padding: '10px', borderRadius: '6px', marginBottom: '15px' }}>{success}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input 
            type="password" 
            placeholder="Yeni Şifre" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            style={{ padding: '12px', borderRadius: '6px', border: '1px solid #1c2233', background: '#11111a', color: '#fff', outline: 'none' }} 
            required 
          />
          
          <div style={{ fontSize: '0.8rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px', padding: '0 5px' }}>
            <span style={{ color: hasMinLen ? '#00ff88' : '#8a8a9a' }}>{hasMinLen ? '✓' : '×'} En az 8 karakter</span>
            <span style={{ color: hasUpper ? '#00ff88' : '#8a8a9a' }}>{hasUpper ? '✓' : '×'} En az 1 Büyük harf</span>
            <span style={{ color: hasLower ? '#00ff88' : '#8a8a9a' }}>{hasLower ? '✓' : '×'} En az 1 Küçük harf</span>
            <span style={{ color: hasNumber ? '#00ff88' : '#8a8a9a' }}>{hasNumber ? '✓' : '×'} En az 1 Rakam</span>
            <span style={{ color: hasSpecial ? '#00ff88' : '#8a8a9a' }}>{hasSpecial ? '✓' : '×'} En az 1 Özel Karakter</span>
          </div>

          <input 
            type="password" 
            placeholder="Şifreyi Tekrar Girin" 
            value={confirmPassword} 
            onChange={e => setConfirmPassword(e.target.value)} 
            style={{ padding: '12px', borderRadius: '6px', border: '1px solid #1c2233', background: '#11111a', color: '#fff', outline: 'none' }} 
            required 
          />

          <button type="submit" disabled={loading} className="btn btn-primary" style={{ marginTop: '10px', width: '100%', padding: '12px', background: '#00ff88', color: '#000', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
            {loading ? 'Güncelleniyor...' : 'Şifreyi Güncelle'}
          </button>
        </form>
      </div>
    </div>
  );
}
