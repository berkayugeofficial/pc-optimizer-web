import { blogPosts } from '../../../data/blogPosts';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);
  if (!post) return { title: 'Bulunamadı' };
  
  return {
    title: `${post.title} - PC Optimizer PRO`,
    description: post.excerpt,
  };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Çok basit bir Markdown - HTML dönüştürücü (Güvenli, kendi verimiz)
  const renderContent = (text: string) => {
    return text.split('\n').map((line, idx) => {
      if (line.startsWith('# ')) return <h1 key={idx} style={{fontSize: '2.5rem', margin: '40px 0 20px', color: '#00ff88'}}>{line.replace('# ', '')}</h1>;
      if (line.startsWith('## ')) return <h2 key={idx} style={{fontSize: '2rem', margin: '30px 0 15px', color: '#fff'}}>{line.replace('## ', '')}</h2>;
      if (line.startsWith('### ')) return <h3 key={idx} style={{fontSize: '1.5rem', margin: '20px 0 10px', color: '#ccc'}}>{line.replace('### ', '')}</h3>;
      if (line.startsWith('- ')) return <li key={idx} style={{marginLeft: '20px', marginBottom: '10px', color: '#bbb', fontSize: '1.1rem'}}>{line.replace('- ', '')}</li>;
      if (line.startsWith('> ')) return <blockquote key={idx} style={{borderLeft: '4px solid #ff2244', padding: '15px 20px', margin: '20px 0', background: '#1a1a1a', fontStyle: 'italic', color: '#ddd'}} dangerouslySetInnerHTML={{__html: line.replace('> ', '').replace(/\*\*(.*?)\*\*/g, '<strong style="color:#00ff88">$1</strong>')}} />;
      if (line.trim() === '') return <br key={idx} />;
      return <p key={idx} style={{marginBottom: '15px', lineHeight: '1.8', fontSize: '1.1rem', color: '#bbb'}} dangerouslySetInnerHTML={{__html: line.replace(/\*\*(.*?)\*\*/g, '<strong style="color:#fff">$1</strong>')}} />;
    });
  };

  return (
    <main style={{ padding: '120px 20px', minHeight: '100vh', background: '#0a0a0a' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <Link href="/blog" style={{ color: '#00ff88', textDecoration: 'none', marginBottom: '30px', display: 'inline-block' }}>
          ← Tüm Yazılara Dön
        </Link>
        <div style={{ color: '#666', marginBottom: '20px' }}>
          {new Date(post.date).toLocaleDateString('tr-TR')}
        </div>
        
        <article style={{ background: '#111', padding: '40px', borderRadius: '15px', border: '1px solid #222' }}>
          {renderContent(post.content)}
        </article>

        <div style={{ marginTop: '50px', textAlign: 'center', padding: '40px', background: 'linear-gradient(45deg, #111, #1a1a1a)', borderRadius: '15px', border: '1px solid #333' }}>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '15px' }}>Bilgisayarınızın Tam Potansiyelini Keşfedin</h3>
          <p style={{ color: '#aaa', marginBottom: '20px' }}>Oyunlarda donmalara ve düşük FPS'e veda etmek için PC Optimizer PRO'yu hemen deneyin.</p>
          <Link href="/#pricing" className="btn btn-primary">
            Hemen İndir
          </Link>
        </div>
      </div>
    </main>
  );
}
