'use client'

import React, { useState, useRef, useEffect } from 'react';
import { supabase } from '../utils/supabase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const turkeyCities = [
  "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Aksaray", "Amasya", "Ankara", "Antalya", "Ardahan", "Artvin",
  "Aydın", "Balıkesir", "Bartın", "Batman", "Bayburt", "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur",
  "Bursa", "Çanakkale", "Çankırı", "Çorum", "Denizli", "Diyarbakır", "Düzce", "Edirne", "Elazığ", "Erzincan",
  "Erzurum", "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkari", "Hatay", "Iğdır", "Isparta", "İstanbul",
  "İzmir", "Kahramanmaraş", "Karabük", "Karaman", "Kars", "Kastamonu", "Kayseri", "Kırıkkale", "Kırklareli", "Kırşehir",
  "Kilis", "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa", "Mardin", "Mersin", "Muğla", "Muş",
  "Nevşehir", "Niğde", "Ordu", "Osmaniye", "Rize", "Sakarya", "Samsun", "Siirt", "Sinop", "Sivas",
  "Şanlıurfa", "Şırnak", "Tekirdağ", "Tokat", "Trabzon", "Tunceli", "Uşak", "Van", "Yalova", "Yozgat", "Zonguldak"
].sort();

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isForgotPassword, setIsForgotPassword] = useState(false);

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  
  // Custom City Dropdown State
  const [city, setCity] = useState('');
  const [citySearch, setCitySearch] = useState('');
  const [isCityOpen, setIsCityOpen] = useState(false);
  
  const [phone, setPhone] = useState('');

  // Password Visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const cityDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(event.target as Node)) {
        setIsCityOpen(false);
        setCity(citySearch); 
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [citySearch]);

  const filteredCities = turkeyCities.filter(c => 
    c.toLocaleLowerCase('tr-TR').includes(citySearch.toLocaleLowerCase('tr-TR'))
  );

  if (!isOpen) return null;

  // Password Constraints Check
  const hasMinLen = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const passwordsMatch = password === confirmPassword;
  
  const isPasswordValid = hasMinLen && hasUpper && hasLower && hasNumber && hasSpecial;

  const handleSubmit = async (e: React.FormEvent) => {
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

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) setError(error.message);
      else onClose();
    } else {
      // Register
      if (!isPasswordValid) {
        setError('Lütfen şifrenizin tüm güvenlik kurallarına uyduğundan emin olun.');
        setLoading(false);
        return;
      }
      if (!passwordsMatch) {
        setError('Şifreler birbiriyle eşleşmiyor.');
        setLoading(false);
        return;
      }

      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (signUpError) {
        setError(signUpError.message);
      } else if (data.user) {
        const { error: insertError } = await supabase.from('users').insert({
          id: data.user.id,
          email,
          first_name: firstName,
          last_name: lastName,
          birth_date: birthDate || null,
          country: 'Türkiye',
          city: city || citySearch,
          phone: `+90${phone}`,
        });

        if (insertError) {
          setError(insertError.message);
        } else {
          onClose();
        }
      }
    }
    setLoading(false);
  };

  const EyeIcon = ({ show, toggle }: { show: boolean, toggle: () => void }) => (
    <span 
      onClick={toggle} 
      style={{ 
        position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', 
        cursor: 'pointer', color: show ? '#00ff88' : '#8a8a9a', fontSize: '1.2rem',
        userSelect: 'none'
      }}
    >
      {show ? '👁️' : '👁️‍🗨️'}
    </span>
  );

  return (
    <div className="lightbox-overlay" style={{ alignItems: 'flex-start', paddingTop: '50px', overflowY: 'auto' }}>
      <div style={{ 
        background: '#11111a', 
        padding: '30px', 
        borderRadius: '12px', 
        border: '1px solid #1c2233', 
        width: '100%', 
        maxWidth: '500px', 
        position: 'relative',
        boxShadow: '0 0 50px rgba(0, 255, 136, 0.15)' 
      }}>
        {/* Top Left Logo / App Icon */}
        <div style={{ position: 'absolute', top: '15px', left: '20px', fontSize: '1.2rem', fontWeight: '900', fontFamily: 'Outfit, sans-serif' }}>
          <span style={{ color: '#00ff88' }}>PC</span> <span style={{ color: '#ff2244' }}>PRO</span>
        </div>

        {/* Close Button */}
        <button onClick={onClose} style={{ position: 'absolute', top: '15px', right: '20px', background: 'transparent', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
        
        <h2 style={{ textAlign: 'center', marginBottom: '20px', marginTop: '10px', fontFamily: 'Outfit, sans-serif' }}>
          {isForgotPassword ? 'Şifremi Unuttum' : (isLogin ? 'Giriş Yap' : 'Kayıt Ol')}
        </h2>

        {error && <div style={{ background: '#ff224422', border: '1px solid #ff2244', color: '#ff2244', padding: '10px', borderRadius: '6px', marginBottom: '15px', fontSize: '0.9rem' }}>{error}</div>}
        {success && <div style={{ background: '#00ff8822', border: '1px solid #00ff88', color: '#00ff88', padding: '10px', borderRadius: '6px', marginBottom: '15px', fontSize: '0.9rem' }}>{success}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {!isLogin && (
            <>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input required type="text" placeholder="Adınız" value={firstName} onChange={e => setFirstName(e.target.value)} style={{...inputStyle, width: '50%'}} />
                <input required type="text" placeholder="Soyadınız" value={lastName} onChange={e => setLastName(e.target.value)} style={{...inputStyle, width: '50%'}} />
              </div>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <input 
                  required 
                  type="date" 
                  value={birthDate} 
                  onChange={e => setBirthDate(e.target.value)} 
                  onClick={(e) => 'showPicker' in e.currentTarget && (e.currentTarget as any).showPicker()}
                  style={{...inputStyle, width: '50%', colorScheme: 'dark'}} 
                  title="Doğum Tarihi (Takvimden Seçin)" 
                />
                
                <div ref={cityDropdownRef} style={{ position: 'relative', width: '50%' }}>
                  <input 
                    required 
                    type="text"
                    placeholder="Şehir Seçin veya Yazın" 
                    value={citySearch} 
                    onChange={e => {
                      setCitySearch(e.target.value);
                      setIsCityOpen(true);
                    }} 
                    onFocus={() => setIsCityOpen(true)}
                    style={{...inputStyle, width: '100%'}} 
                  />
                  {isCityOpen && (
                    <ul style={{
                      position: 'absolute', top: '100%', left: 0, width: '100%', maxHeight: '200px', overflowY: 'auto',
                      background: '#11111a', border: '1px solid #1c2233', borderRadius: '6px', marginTop: '5px',
                      padding: 0, margin: '5px 0 0 0', listStyle: 'none', zIndex: 10, boxShadow: '0 10px 30px rgba(0,0,0,0.8)'
                    }}>
                      {filteredCities.length > 0 ? filteredCities.map(c => (
                        <li 
                          key={c} 
                          onClick={() => { setCity(c); setCitySearch(c); setIsCityOpen(false); }}
                          style={{ padding: '10px 15px', cursor: 'pointer', color: '#fff', borderBottom: '1px solid #1c2233', transition: 'background 0.2s' }}
                          onMouseEnter={(e) => e.currentTarget.style.background = '#1c2233'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          {c}
                        </li>
                      )) : (
                        <li style={{ padding: '10px 15px', color: '#8a8a9a', fontStyle: 'italic' }}>Sonuç bulunamadı</li>
                      )}
                    </ul>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <div style={{...inputStyle, width: '80px', textAlign: 'center', background: '#1c2233', color: '#8a8a9a', cursor: 'not-allowed'}}>
                  +90
                </div>
                <input required type="tel" placeholder="Telefon Numaranız (5XX XXX XX XX)" value={phone} onChange={e => setPhone(e.target.value)} style={{...inputStyle, flex: 1}} />
              </div>
            </>
          )}

          <div>
            <input required type="email" placeholder="E-posta Adresiniz" value={email} onChange={e => setEmail(e.target.value)} style={{...inputStyle, width: '100%'}} />
            {!isLogin && (
              <p style={{ fontSize: '0.8rem', color: '#ffb700', marginTop: '5px' }}>
                ⚠️ Lütfen e-postanızı doğru girin, lisans keyiniz mail üzerinden iletilecektir.
              </p>
            )}
          </div>

          {!isForgotPassword && (
          <div style={{ position: 'relative' }}>
            <input 
              required 
              type={showPassword ? "text" : "password"} 
              placeholder="Şifreniz" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              style={{...inputStyle, width: '100%', paddingRight: '40px'}} 
            />
            <EyeIcon show={showPassword} toggle={() => setShowPassword(!showPassword)} />
            
            {isLogin && !isForgotPassword && (
              <div style={{ textAlign: 'right', marginTop: '8px' }}>
                <span onClick={() => { setIsForgotPassword(true); setError(''); setSuccess(''); }} style={{ color: '#8a8a9a', fontSize: '0.85rem', cursor: 'pointer', textDecoration: 'underline' }}>Şifremi Unuttum?</span>
              </div>
            )}
          </div>
          )}

          {!isLogin && !isForgotPassword && (
            <>
              {/* Password Constraints Tracker */}
              <div style={{ fontSize: '0.8rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px', padding: '0 5px' }}>
                <span style={{ color: hasMinLen ? '#00ff88' : '#8a8a9a' }}>{hasMinLen ? '✓' : '○'} En az 8 karakter</span>
                <span style={{ color: hasUpper ? '#00ff88' : '#8a8a9a' }}>{hasUpper ? '✓' : '○'} En az 1 Büyük harf</span>
                <span style={{ color: hasLower ? '#00ff88' : '#8a8a9a' }}>{hasLower ? '✓' : '○'} En az 1 Küçük harf</span>
                <span style={{ color: hasNumber ? '#00ff88' : '#8a8a9a' }}>{hasNumber ? '✓' : '○'} En az 1 Rakam</span>
                <span style={{ color: hasSpecial ? '#00ff88' : '#8a8a9a' }}>{hasSpecial ? '✓' : '○'} En az 1 Özel Karakter</span>
              </div>

              <div style={{ position: 'relative' }}>
                <input 
                  required 
                  type={showConfirmPassword ? "text" : "password"} 
                  placeholder="Şifreyi Tekrar Girin" 
                  value={confirmPassword} 
                  onChange={e => setConfirmPassword(e.target.value)} 
                  style={{
                    ...inputStyle, 
                    width: '100%', 
                    paddingRight: '40px',
                    borderColor: confirmPassword && !passwordsMatch ? '#ff2244' : (confirmPassword && passwordsMatch ? '#00ff88' : '#1c2233')
                  }} 
                />
                <EyeIcon show={showConfirmPassword} toggle={() => setShowConfirmPassword(!showConfirmPassword)} />
              </div>
            </>
          )}

          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
            {loading ? 'Lütfen bekleyin...' : (isForgotPassword ? 'Sıfırlama Linki Gönder' : (isLogin ? 'Giriş Yap' : 'Kayıt Ol'))}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem', color: '#8a8a9a' }}>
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
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: '12px',
  borderRadius: '6px',
  border: '1px solid #1c2233',
  background: '#0a0a0f',
  color: '#fff',
  outline: 'none',
  fontSize: '1rem',
  fontFamily: 'Inter, sans-serif'
};
