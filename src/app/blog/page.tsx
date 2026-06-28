import Link from 'next/link';
import { blogPosts } from '../../data/blogPosts';

export const metadata = {
  title: 'Blog & Rehberler - PC Optimizer PRO',
  description: 'Oyunlarda FPS artırma, ping düşürme ve bilgisayar hızlandırma rehberleri.',
};

export default function BlogIndex() {
  return (
    <main style={{ padding: '120px 20px', minHeight: '100vh', background: '#0a0a0a' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>
          Bilgi <span className="text-neon-cyan">Merkezi</span>
        </h1>
        <p style={{ color: '#aaa', fontSize: '1.2rem', marginBottom: '50px' }}>
          Sisteminizi ve oyun deneyiminizi en üst seviyeye çıkaracak ipuçları ve rehberler.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {blogPosts.map(post => (
            <Link 
              key={post.slug} 
              href={`/blog/${post.slug}`}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div 
                style={{ 
                  background: '#111', 
                  border: '1px solid #333', 
                  borderRadius: '12px', 
                  padding: '30px', 
                  transition: 'transform 0.2s, borderColor 0.2s',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.borderColor = '#00ff88';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = '#333';
                }}
              >
                <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '10px' }}>
                  {new Date(post.date).toLocaleDateString('tr-TR')}
                </div>
                <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '15px' }}>
                  {post.title}
                </h2>
                <p style={{ color: '#aaa', lineHeight: '1.6' }}>
                  {post.excerpt}
                </p>
                <div style={{ color: '#00ff88', marginTop: '20px', fontWeight: 'bold' }}>
                  Devamını Oku →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
