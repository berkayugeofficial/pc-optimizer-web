import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'PC Optimizer PRO - İndir',
  description: 'PC Optimizer PRO uygulamasını indirin ve lisans anahtarınızla aktif edin.',
}

export default function DownloadPage() {
  return (
    <main className="container" style={{ padding: '80px 20px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', background: '#11111a', border: '1px solid #1c2233', borderRadius: '16px', padding: '40px 30px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
        <span style={{ fontSize: '64px', marginBottom: '20px', display: 'block' }}>⚡</span>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '15px' }}>PC Optimizer <span className="text-neon-red">PRO</span></h1>
        <p style={{ color: '#8a8a9a', marginBottom: '30px', fontSize: '1.1rem' }}>Sistem gecikmesini yok edin, oyunlarınızı en yüksek performansta çalıştırın.</p>
        
        <a 
          href="https://www.mediafire.com/file/ikdcjq9wo1taxro/PCOptimizerPRO.zip/file" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn btn-primary"
          style={{ width: '100%', display: 'inline-block', marginBottom: '30px', padding: '16px' }}
        >
          PROGRAMI İNDİR (MediaFire)
        </a>
        
        <div style={{ textAlign: 'left', borderTop: '1px solid #1c2233', paddingTop: '30px' }}>
          <h3 style={{ color: '#00ff88', marginBottom: '15px', fontSize: '1.2rem' }}>Kurulum Adımları:</h3>
          <ol style={{ paddingLeft: '20px', lineHeight: '1.8', color: '#8a8a9a' }}>
            <li style={{ marginBottom: '10px' }}>İndirdiğiniz <strong>PCOptimizerPRO.zip</strong> dosyasını klasöre çıkartın.</li>
            <li style={{ marginBottom: '10px' }}>Klasör içerisindeki kırmızı roket logolu <strong>PCOptimizer.exe</strong>'yi çalıştırın.</li>
            <li style={{ marginBottom: '10px' }}>Satın aldığınız VIP lisans anahtarını açılan ekrandaki lisans alanına yapıştırarak <strong>"Aktif Et"</strong> butonuna basın.</li>
          </ol>
        </div>
      </div>
    </main>
  );
}
