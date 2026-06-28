export const blogPosts = [
  {
    slug: 'oyunlarda-fps-nasil-artirilir',
    title: 'Oyunlarda FPS Nasıl Artırılır? Detaylı Rehber 2026',
    date: '2026-06-28',
    excerpt: 'Düşük FPS kabusuna son! Valorant, CS2 ve benzeri rekabetçi oyunlarda FPS artırmanın kanıtlanmış yöntemlerini adım adım inceliyoruz.',
    content: `
# Oyunlarda FPS Nasıl Artırılır? (2026 Rehberi)

Oyunlarda yüksek FPS (Frame Per Second - Saniyedeki Kare Sayısı) almak, özellikle rekabetçi e-spor oyunlarında hayati öneme sahiptir. Düşük FPS, input lag (girdi gecikmesi) yaratarak rakiplerinize karşı büyük bir dezavantaj sağlar.

## 1. Arka Plan Uygulamalarını Kapatın
Oyun oynarken arkada çalışan gereksiz uygulamalar, işlemcinizin (CPU) ve RAM'inizin büyük bir kısmını tüketir. Windows'un kendi hizmetleri bile oyun performansınızı %10-%15 oranında düşürebilir.
- Görev Yöneticisini (Ctrl+Shift+Esc) açın.
- Başlangıç sekmesinden gereksiz programları devre dışı bırakın.

## 2. Güç Planını "Yüksek Performans" Yapın
Windows varsayılan olarak "Dengeli" güç planını kullanır. Bu da işlemcinizin tam hızda çalışmasını engeller.
- Denetim Masası > Donanım ve Ses > Güç Seçenekleri
- Buradan "Yüksek Performans" veya "Nihai Performans" modunu seçin.

## 3. Ekran Kartı (GPU) Sürücülerini Güncelleyin
NVIDIA veya AMD ekran kartınızın sürücülerini düzenli olarak güncellemek, yeni çıkan oyunlarda devasa FPS artışları sağlayabilir. 

## 4. Oyun İçi Ayarları Optimize Edin
Her oyunu "Ultra" ayarlarda oynamak zorunda değilsiniz. E-sporcular genellikle gölgeleri ve anti-aliasing (kenar yumuşatma) ayarlarını en düşüğe çekerek maksimum FPS ve netlik hedeflerler.

> İpucu: Bütün bunları manuel yapmak yerine, sisteminizdeki gereksiz yükleri tek tıkla temizlemek, CPU önceliğini oyunlara vermek ve Telemetriyi kapatmak için **PC Optimizer PRO** kullanabilirsiniz!
    `
  },
  {
    slug: 'ping-dusurme-taktikleri',
    title: 'Ping Nasıl Düşürülür? Gecikmesiz Oyun İçin Ağ Ayarları',
    date: '2026-06-25',
    excerpt: 'Mermileriniz gitmiyor mu? Yüksek ping ve packet loss sorunlarını çözerek rakiplerinizden 1 adım önde olmanın ağ sırları.',
    content: `
# Ping Nasıl Düşürülür? 

Ping, bilgisayarınızdan çıkan bir verinin oyun sunucusuna ulaşıp tekrar size dönmesine kadar geçen süredir. Ne kadar düşükse, o kadar iyidir. Peki ping nasıl düşürülür?

## 1. Wi-Fi Yerine Kablolu (Ethernet) Bağlantı Kullanın
Wi-Fi bağlantısı havadan veri aktardığı için sinyal kayıplarına ve anlık gecikme fırlamalarına (ping spike) çok müsaittir. Eğer online oyun oynuyorsanız mutlaka CAT6 veya CAT7 bir ethernet kablosu kullanın.

## 2. Arka Planda İndirme Yapan Uygulamaları Durdurun
Windows Update, Steam güncellemeleri veya arkada açık kalan bir Netflix sekmesi tüm bant genişliğinizi sömürebilir. Oyuna girmeden önce ağı kullanan her şeyi kapattığınızdan emin olun.

## 3. Nagle Algoritmasını Kapatın
Windows, ağ paketlerini biriktirip toplu göndermek için Nagle adında bir algoritma kullanır. Bu durum webde gezinmek için iyi olsa da, oyunlar için felakettir. Nagle algoritmasını kayıt defterinden (Regedit) kapatarak gecikmeyi düşürebilirsiniz.

## 4. Doğru DNS Sunucusunu Seçin
İnternet sağlayıcınızın varsayılan DNS adresleri yavaş olabilir. Google (8.8.8.8) veya Cloudflare (1.1.1.1) DNS kullanarak ağ çözümleme hızınızı artırabilirsiniz.

> **PC Optimizer PRO** ile tüm bu ağ ayarlarını, Nagle algoritmasını ve Gaming DNS atamalarını tek tıklamayla otomatik olarak sisteminize entegre edebilirsiniz!
    `
  }
];
