export default function Contact() {
  return (
    <main className="container" style={{ padding: '100px 20px', minHeight: '80vh', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ color: '#00ff88', marginBottom: '30px' }}>İletişim</h1>
      
      <div style={{ color: '#ccc', lineHeight: '1.8' }}>
        <p>Bize her türlü soru, görüş ve teknik destek talebiniz için aşağıdaki kanallardan ulaşabilirsiniz.</p>
        <br/>
        
        <div style={{ background: '#11111a', padding: '30px', borderRadius: '12px', border: '1px solid #1c2233' }}>
          <h3 style={{ color: '#fff', marginBottom: '15px' }}>Destek E-Posta</h3>
          <p style={{ fontSize: '1.2rem' }}><a href="mailto:destek.pcoptimizer@gmail.com" style={{ color: '#00ff88', textDecoration: 'none' }}>destek.pcoptimizer@gmail.com</a></p>
          <p style={{ fontSize: '0.9rem', color: '#888', marginTop: '10px' }}>E-postalarınıza genellikle 24 saat içerisinde yanıt verilmektedir.</p>
        </div>
        
        <br/>
        <div style={{ background: '#11111a', padding: '30px', borderRadius: '12px', border: '1px solid #1c2233' }}>
          <h3 style={{ color: '#fff', marginBottom: '15px' }}>Lisans Sorunları</h3>
          <p>Eğer satın aldığınız lisansınız e-posta adresinize ulaşmadıysa, lütfen ödeme yaptığınız e-posta adresi üzerinden bizimle iletişime geçin. Sistemimizdeki kayıtlar kontrol edildikten sonra lisansınız manuel olarak teslim edilecektir.</p>
        </div>
      </div>
    </main>
  );
}
