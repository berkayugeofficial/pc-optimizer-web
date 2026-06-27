export default function Iletisim() {
  return (
    <div className="container" style={{ paddingTop: '100px', paddingBottom: '100px', minHeight: '80vh' }}>
      <div style={{ backgroundColor: '#090b10', padding: '40px', borderRadius: '12px', border: '1px solid #1c2233' }}>
        <h1 style={{ color: '#00ff66', marginBottom: '30px' }}>İletişim Bilgileri</h1>
        <div style={{ color: '#ccc', lineHeight: '1.6' }}>
          <p>Bizimle her türlü soru, öneri, teknik destek veya şikayetleriniz için aşağıdaki bilgilerden 7/24 iletişime geçebilirsiniz.</p>
          <br/>
          <div style={{ padding: '20px', backgroundColor: '#131722', borderRadius: '8px', border: '1px solid #1c2233' }}>
            <h3 style={{ color: '#fff', marginBottom: '15px' }}>PC Optimizer PRO Destek Ekibi</h3>
            <p><strong>E-Posta:</strong> destek@pcoptimizerpro.com</p>
            <p><strong>Çalışma Saatleri:</strong> Pazartesi - Cuma / 09:00 - 18:00</p>
            <p><strong>Vergi Numarası:</strong> (Firma Kurulumundan Sonra Eklenecektir)</p>
          </div>
          <br/>
          <p style={{ fontSize: '14px', color: '#888' }}>Not: E-posta taleplerinize genellikle 24 saat içerisinde yanıt verilmektedir.</p>
        </div>
      </div>
    </div>
  );
}
