import type { Metadata } from 'next'
import './globals.css'

import { AuthProvider } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import CookieBanner from '../components/CookieBanner'

export const metadata: Metadata = {
  title: 'PC Optimizer PRO - Esport Edition',
  description: 'Sistem gecikmesini en aza indir, ağ ve işlemci performansını üst düzeye çıkar. Rekabet avantajı kazan.',
  verification: {
    google: 'ryRIQ9erivUnGokG6JA7K3WNNgsqx1PutHYqilouBb0',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body>
        <AuthProvider>
          <Navbar />
          {children}
          <CookieBanner />
          <footer style={{ backgroundColor: '#050508', borderTop: '1px solid #1c2233', padding: '40px 0', marginTop: 'auto' }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <a href="/hakkimizda" style={{ color: '#788299', textDecoration: 'none', fontSize: '14px' }}>Hakkımızda</a>
                <span style={{ color: '#1c2233' }}>|</span>
                <a href="/gizlilik-politikasi" style={{ color: '#788299', textDecoration: 'none', fontSize: '14px' }}>Gizlilik Politikası</a>
                <span style={{ color: '#1c2233' }}>|</span>
                <a href="/kullanim-kosullari" style={{ color: '#788299', textDecoration: 'none', fontSize: '14px' }}>Kullanım Koşulları</a>
                <span style={{ color: '#1c2233' }}>|</span>
                <a href="/mesafeli-satis-sozlesmesi" style={{ color: '#788299', textDecoration: 'none', fontSize: '14px' }}>Mesafeli Satış Sözleşmesi</a>
                <span style={{ color: '#1c2233' }}>|</span>
                <a href="/iptal-iade-kosullari" style={{ color: '#788299', textDecoration: 'none', fontSize: '14px' }}>İptal ve İade Koşulları</a>
                <span style={{ color: '#1c2233' }}>|</span>
                <a href="/iletisim" style={{ color: '#788299', textDecoration: 'none', fontSize: '14px' }}>İletişim</a>
              </div>
              <p style={{ color: '#444', fontSize: '13px', margin: 0 }}>&copy; 2026 PC Optimizer PRO. Tüm hakları saklıdır.</p>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  )
}
