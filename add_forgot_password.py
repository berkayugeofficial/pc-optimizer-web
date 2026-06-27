import os

filepath = r"C:\Users\berka\.gemini\antigravity\scratch\pc-optimizer-web\src\components\AuthModal.tsx"
with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

# Add states
content = content.replace("const [error, setError] = useState('');", "const [error, setError] = useState('');\n  const [success, setSuccess] = useState('');\n  const [isForgotPassword, setIsForgotPassword] = useState(false);")

# Update handleSubmit
old_handle = """  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (isLogin) {"""

new_handle = """  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    if (isForgotPassword) {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + '/reset-password',
      });
      if (resetError) {
        setError(resetError.message);
      } else {
        setSuccess('Şifre sıfırlama bağlantısı e-postanıza gönderildi. Lütfen gelen kutunuzu kontrol edin.');
      }
      setLoading(false);
      return;
    }

    if (isLogin) {"""
content = content.replace(old_handle, new_handle)

# Update title
content = content.replace("{isLogin ? 'Giriş Yap' : 'Kayıt Ol'}", "{isForgotPassword ? 'Şifremi Unuttum' : (isLogin ? 'Giriş Yap' : 'Kayıt Ol')}")

# Update success message display
old_err_display = """{error && <div style={{ background: '#ff224422', border: '1px solid #ff2244', color: '#ff2244', padding: '10px', borderRadius: '6px', marginBottom: '15px', fontSize: '0.9rem' }}>{error}</div>}"""
new_err_display = old_err_display + """\n        {success && <div style={{ background: '#00ff8822', border: '1px solid #00ff88', color: '#00ff88', padding: '10px', borderRadius: '6px', marginBottom: '15px', fontSize: '0.9rem' }}>{success}</div>}"""
content = content.replace(old_err_display, new_err_display)

# Conditionally render password inputs
# I will find the password container.
old_pass_section = """          <div style={{ position: 'relative' }}>
            <input 
              required 
              type={showPassword ? "text" : "password"} 
              placeholder="Şifreniz" """

new_pass_section = """          {!isForgotPassword && (
          <div style={{ position: 'relative' }}>
            <input 
              required 
              type={showPassword ? "text" : "password"} 
              placeholder="Şifreniz" """

content = content.replace(old_pass_section, new_pass_section)

# After the password toggle button in the login section
old_toggle_btn = """            <EyeIcon show={showPassword} toggle={() => setShowPassword(!showPassword)} />
          </div>

          {!isLogin && ("""

new_toggle_btn = """            <EyeIcon show={showPassword} toggle={() => setShowPassword(!showPassword)} />
            
            {isLogin && !isForgotPassword && (
              <div style={{ textAlign: 'right', marginTop: '8px' }}>
                <span onClick={() => { setIsForgotPassword(true); setError(''); setSuccess(''); }} style={{ color: '#8a8a9a', fontSize: '0.85rem', cursor: 'pointer', textDecoration: 'underline' }}>Şifremi Unuttum?</span>
              </div>
            )}
          </div>
          )}

          {!isLogin && !isForgotPassword && ("""

content = content.replace(old_toggle_btn, new_toggle_btn)

# Button text
old_btn_txt = "{loading ? 'Lütfen bekleyin...' : (isLogin ? 'Giriş Yap' : 'Kayıt Ol')}"
new_btn_txt = "{loading ? 'Lütfen bekleyin...' : (isForgotPassword ? 'Sıfırlama Linki Gönder' : (isLogin ? 'Giriş Yap' : 'Kayıt Ol'))}"
content = content.replace(old_btn_txt, new_btn_txt)

# Footer text
old_footer = """        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem', color: '#8a8a9a' }}>
          {isLogin ? "Hesabınız yok mu? " : "Zaten üye misiniz? "}
          <span onClick={() => {
            setIsLogin(!isLogin);
            setError('');
            setPassword('');
            setConfirmPassword('');
          }} style={{ color: '#00ff88', cursor: 'pointer', textDecoration: 'underline' }}>
            {isLogin ? 'Kayıt Ol' : 'Giriş Yap'}
          </span>
        </p>"""

new_footer = """        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem', color: '#8a8a9a' }}>
          {isForgotPassword ? "Şifrenizi hatırladınız mı? " : (isLogin ? "Hesabınız yok mu? " : "Zaten üye misiniz? ")}
          <span onClick={() => {
            if (isForgotPassword) {
              setIsForgotPassword(false);
              setIsLogin(true);
            } else {
              setIsLogin(!isLogin);
            }
            setError('');
            setSuccess('');
            setPassword('');
            setConfirmPassword('');
          }} style={{ color: '#00ff88', cursor: 'pointer', textDecoration: 'underline' }}>
            {isForgotPassword ? 'Giriş Yap' : (isLogin ? 'Kayıt Ol' : 'Giriş Yap')}
          </span>
        </p>"""

content = content.replace(old_footer, new_footer)

with open(filepath, "w", encoding="utf-8") as f:
    f.write(content)

# Now create reset-password page
reset_dir = r"C:\Users\berka\.gemini\antigravity\scratch\pc-optimizer-web\src\app\reset-password"
os.makedirs(reset_dir, exist_ok=True)

reset_code = """'use client'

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
"""

with open(os.path.join(reset_dir, "page.tsx"), "w", encoding="utf-8") as f:
    f.write(reset_code)

print("Forgot Password feature added")
