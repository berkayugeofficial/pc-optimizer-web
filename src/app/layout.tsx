import type { Metadata } from 'next'
import './globals.css'

import { AuthProvider } from '../context/AuthContext'
import Navbar from '../components/Navbar'

export const metadata: Metadata = {
  title: 'PC Optimizer PRO - Esport Edition',
  description: 'Sistem gecikmesini en aza indir, ağ ve işlemci performansını üst düzeye çıkar. Rekabet avantajı kazan.',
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
          <footer>
            <div className="container">
              <p>&copy; 2026 PC Optimizer PRO. Tüm hakları saklıdır.</p>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  )
}
