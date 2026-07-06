'use client'

import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import AuthModal from '../components/AuthModal';
import Reviews from '../components/Reviews';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  
  // Carousel for PRO Images
  const proImages = ['/2.jpg', '/pro-2.jpg', '/pro-3.jpg', '/pro-4.jpg'];
  const [currentProImageIndex, setCurrentProImageIndex] = useState(0);

  const nextProImage = () => setCurrentProImageIndex((prev) => (prev + 1) % proImages.length);
  const prevProImage = () => setCurrentProImageIndex((prev) => (prev - 1 + proImages.length) % proImages.length);

  const { user } = useAuth();

  const handleCheckout = () => {
    window.open("https://www.shopier.com/pc_optimezer_pro/48519553", "_blank");
  };

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1>Sıfır Gecikme.<br/><span className="text-neon-green">Maksimum FPS.</span></h1>
          <p>Bilgisayarınızın gizli potansiyelini ortaya çıkarın. E-sporcuların kullandığı derin Windows ve oyun optimizasyonları artık tek tık uzağınızda.</p>
          <div className="hero-buttons">
            <a href="#pricing" className="btn btn-primary">ÖMÜR BOYU LİSANS AL</a>
            <a href="#features" className="btn btn-secondary">ÖZELLİKLERİ İNCELE</a>
          </div>
        </div>
      </section>
      
      {/* UI Showcase */}
      <section id="showcase" className="showcase container" style={{ padding: '40px 0', textAlign: 'center' }}>
        <h2 className="section-title">Muazzam Tasarım, <span className="text-neon-cyan">Basit Kullanım</span></h2>
        <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1', minWidth: '300px', maxWidth: '500px' }}>
            <h3 style={{ marginBottom: '15px', color: '#ffb700' }}>Ücretsiz (Standart) Sürüm</h3>
            <img src="/1.jpg" alt="Free Version UI" className="showcase-img-free" onClick={() => setLightboxImg('/1.jpg')} style={{ width: '100%', borderRadius: '12px', border: '1px solid #1c2233', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }} />
          </div>
          <div style={{ flex: '1', minWidth: '300px', maxWidth: '500px', position: 'relative' }}>
            <h3 style={{ marginBottom: '15px', color: '#00ff88' }}>VIP (PRO) Sürüm</h3>
            <div style={{ position: 'relative' }}>
              <img 
                src={proImages[currentProImageIndex]} 
                alt={`VIP Version UI ${currentProImageIndex + 1}`} 
                className="showcase-img-pro" 
                onClick={() => setLightboxImg(proImages[currentProImageIndex])} 
                style={{ width: '100%', borderRadius: '12px', border: '1px solid #00ff88', boxShadow: '0 0 30px rgba(0,255,136,0.2)', cursor: 'pointer', transition: 'all 0.3s' }} 
              />
              <button 
                onClick={prevProImage}
                style={{ position: 'absolute', top: '50%', left: '10px', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.8)', color: '#00ff88', border: '1px solid #00ff88', borderRadius: '50%', width: '40px', height: '40px', fontSize: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}
              >
                &#8592;
              </button>
              <button 
                onClick={nextProImage}
                style={{ position: 'absolute', top: '50%', right: '10px', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.8)', color: '#00ff88', border: '1px solid #00ff88', borderRadius: '50%', width: '40px', height: '40px', fontSize: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}
              >
                &#8594;
              </button>
            </div>
            {/* Carousel Göstergeleri (Noktalar) */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '15px' }}>
              {proImages.map((_, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setCurrentProImageIndex(idx)}
                  style={{ 
                    width: '12px', 
                    height: '12px', 
                    borderRadius: '50%', 
                    background: idx === currentProImageIndex ? '#00ff88' : '#333', 
                    cursor: 'pointer', 
                    transition: 'background 0.3s',
                    boxShadow: idx === currentProImageIndex ? '0 0 10px rgba(0,255,136,0.5)' : 'none'
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="pricing">
        <div className="container">
          <h2 className="section-title">Hemen Başla</h2>
          <div className="pricing-grid">
            <div className="price-card">
              <h3 className="price-title">Standart (Ücretsiz)</h3>
              <div className="price-amount">0₺</div>
              <ul className="feature-list">
                <li><i>✓</i> Otomatik RAM Temizleyici</li>
                <li><i>✓</i> Geçici Dosya & Prefetch Temizliği</li>
                <li><i>✓</i> Windows Otomatik Onarım & Debloater</li>
                <li><i>✓</i> Arka Plan Uygulama Engeli</li>
                <li className="disabled"><i>×</i> Sürücü Güncelleyici (Kilitli)</li>
                <li className="disabled"><i>×</i> Oyun Sunucuları Ping Testi (Kilitli)</li>
                <li className="disabled"><i>×</i> E-Spor Oyun Profilleri (Kilitli)</li>
                <li className="disabled"><i>×</i> Derin Kayıt Defteri Enjeksiyonu (Kilitli)</li>
              </ul>
            </div>
            
            <div className="price-card pro">
              <h3 className="price-title">PRO (Ömür Boyu)</h3>
              <div className="price-amount">249₺ <span>/ Tek Sefer</span></div>
              <ul className="feature-list">
                <li><i>✓</i> Ücretsiz Sürümdeki Tüm Özellikler</li>
                <li><i style={{color: '#ff2244'}}>✓</i> WHQL Donanım Sürücü Güncelleyici</li>
                <li><i style={{color: '#ff2244'}}>✓</i> Oyun Sunucuları Ping Testi</li>
                <li><i style={{color: '#ff2244'}}>✓</i> Valorant, CS2, Fortnite Esport Modu</li>
                <li><i style={{color: '#ff2244'}}>✓</i> HPET & Core Parking Kapatma</li>
                <li><i style={{color: '#ff2244'}}>✓</i> MSI Mode (GPU) & Raw Mouse Input</li>
                <li><i style={{color: '#ff2244'}}>✓</i> Düşük Gecikmeli Ağ ve Gaming DNS</li>
                <li><i style={{color: '#ff2244'}}>✓</i> Timer Resolution (0.5ms Tepki Süresi)</li>
              </ul>
              <button 
                className="btn btn-primary" 
                style={{width: '100%'}} 
                onClick={handleCheckout}
                disabled={loading}
              >
                {loading ? 'Yönlendiriliyor...' : 'SATIN AL (Shopier ile Güvenli Ödeme)'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="features container">
        <h2 className="section-title">Neden <span className="text-neon-red">PRO</span>?</h2>
        <div className="grid-3">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Oyun Profilleri</h3>
            <p>E-sporcuların kullandığı özel oyun konfigürasyonlarını (.ini) otomatik enjekte eder.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔥</div>
            <h3>CPU Öncelik Kilidi</h3>
            <p>İşlemci gücünüzün %100'ünü sadece oyuna yönlendirerek ani FPS düşüşlerini önler.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>0.5ms Tepkime Süresi</h3>
            <p>Sistem saat çözünürlüğünü 0.5ms'ye kilitleyerek klavye ve fare gecikmesini (input lag) yok eder.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌐</div>
            <h3>Ağ ve Ping Optimizasyonu</h3>
            <p>Nagle algoritması ve bant genişliği sınırlarını kaldırarak sunucu bağlantınızı hızlandırır.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⏱</div>
            <h3>HPET & Dinamik Tik</h3>
            <p>Mikro takılmalara (stuttering) ve DPC gecikmelerine neden olan sistem zamanlayıcılarını kapatır.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛑</div>
            <h3>Telemetri Engelleme</h3>
            <p>Oyun oynarken arkada çalışan veri toplama hizmetlerini ve güncellemeleri dondurur.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Arka Plan Optimizasyonu</h3>
            <p>Gereksiz Windows hizmetlerini ve uygulamalarını kapatarak RAM tasarrufu sağlar.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👁️</div>
            <h3>Tam Ekran & Görsellik</h3>
            <p>Tam Ekran iyileştirmelerini kapatır ve sistem efektlerini saf performans için optimize eder.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📂</div>
            <h3>Akıllı Dosya Düzenleyici</h3>
            <p>Masaüstü ve indirilenler klasörünüzü otomatik olarak düzenler, dosyaları türlerine göre arşivler.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Canlı Ping Tester</h3>
            <p>Oyun sunucularındaki (Valorant, CS2 vb.) gecikmenizi canlı olarak ölçer ve raporlar.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🧹</div>
            <h3>Extreme Debloat (Derin Temizlik)</h3>
            <p>3. parti OEM çöplerini, yazıcı servislerini ve kullanılmayan Windows mağaza uygulamalarını tamamen dondurarak RAM\'inizi özgürleştirir.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💿</div>
            <h3>WHQL Sürücü Güncelleyici</h3>
            <p>Sistem bileşenlerinizi tarayarak üreticilerin yayınladığı en güncel ve kararlı WHQL sürücüleri otomatik bulur ve yükler.</p>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <Reviews />

      {/* Lightbox Modal */}
      {lightboxImg && (() => {
        const isProImage = proImages.includes(lightboxImg);
        const currentIndex = proImages.indexOf(lightboxImg);

        const goNextLightbox = (e: React.MouseEvent) => {
          e.stopPropagation();
          if (isProImage) {
            setLightboxImg(proImages[(currentIndex + 1) % proImages.length]);
          }
        };

        const goPrevLightbox = (e: React.MouseEvent) => {
          e.stopPropagation();
          if (isProImage) {
            setLightboxImg(proImages[(currentIndex - 1 + proImages.length) % proImages.length]);
          }
        };

        return (
          <div className="lightbox-overlay" onClick={() => setLightboxImg(null)}>
            {isProImage && (
              <button 
                onClick={goPrevLightbox}
                style={{ position: 'absolute', left: '30px', background: 'rgba(0,0,0,0.8)', color: '#00ff88', border: '2px solid #00ff88', borderRadius: '50%', width: '60px', height: '60px', fontSize: '28px', cursor: 'pointer', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                &#8592;
              </button>
            )}
            
            <img src={lightboxImg} alt="Enlarged UI" className="lightbox-img" onClick={(e) => e.stopPropagation()} />
            
            {isProImage && (
              <button 
                onClick={goNextLightbox}
                style={{ position: 'absolute', right: '30px', background: 'rgba(0,0,0,0.8)', color: '#00ff88', border: '2px solid #00ff88', borderRadius: '50%', width: '60px', height: '60px', fontSize: '28px', cursor: 'pointer', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                &#8594;
              </button>
            )}

            <button 
              onClick={() => setLightboxImg(null)}
              style={{ position: 'absolute', top: '30px', right: '30px', background: 'transparent', color: '#fff', border: 'none', fontSize: '40px', cursor: 'pointer', zIndex: 10000 }}
            >
              &times;
            </button>
          </div>
        );
      })()}

      {/* Auth Modal */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </main>
  );
}
