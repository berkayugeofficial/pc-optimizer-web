export default function AboutUs() {
  return (
    <main className="container" style={{ padding: '100px 20px', minHeight: '80vh', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ color: '#00ff88', marginBottom: '30px' }}>Hakkımızda</h1>
      
      <div style={{ color: '#ccc', lineHeight: '1.8' }}>
        <p>
          PC Optimizer PRO, e-sporcuların ve rekabetçi oyuncuların donanımlarından %100 performans alabilmeleri amacıyla kurulmuş özel bir yazılım girişimidir.
        </p>
        <br/>
        <h3>Misyonumuz</h3>
        <p>
          Oyunculardaki en büyük problemlerden biri olan sistem gecikmesini (input lag) ve anlık takılmaları (stuttering) tamamen ortadan kaldırmayı hedefliyoruz. Bilgisayarınızın gücünü kısıtlayan gereksiz Windows hizmetlerini kapatarak saf bir oyun deneyimi sunuyoruz.
        </p>
        <br/>
        <h3>Neden Biz?</h3>
        <p>
          Piyasadaki diğer standart hızlandırma programlarının aksine, PC Optimizer PRO direkt olarak sistemin çekirdek ayarlarına (Registry, HPET, Timer Resolution vb.) müdahale eder ve donanımınızı tamamen oyuna odaklar.
        </p>
      </div>
    </main>
  );
}
