import os

filepath = r"C:\Users\berka\.gemini\antigravity\scratch\pc-optimizer-web\src\app\page.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

old_free = """              <ul className="feature-list">
                <li><i>✓</i> RAM Temizleyici</li>
                <li><i>✓</i> Ping Göstergesi</li>
                <li><i>✓</i> Modern Arayüz</li>
                <li className="disabled"><i>×</i> Oyun Profilleri (Kilitli)</li>
                <li className="disabled"><i>×</i> Kayıt Defteri Enjeksiyonu (Kilitli)</li>
              </ul>"""

new_free = """              <ul className="feature-list">
                <li><i>✓</i> Otomatik RAM Temizleyici</li>
                <li><i>✓</i> Oyun Sunucuları Ping Testi</li>
                <li><i>✓</i> Geçici Dosya & Prefetch Temizliği</li>
                <li><i>✓</i> Windows Otomatik Onarım & Debloater</li>
                <li><i>✓</i> Arka Plan Uygulama Engeli</li>
                <li className="disabled"><i>×</i> E-Spor Oyun Profilleri (Kilitli)</li>
                <li className="disabled"><i>×</i> Derin Kayıt Defteri Enjeksiyonu (Kilitli)</li>
              </ul>"""

old_pro = """              <ul className="feature-list">
                <li><i>✓</i> RAM Temizleyici & Ping Göstergesi</li>
                <li><i style={{color: '#ff2244'}}>✓</i> Auto-Config Oyun Profilleri</li>
                <li><i style={{color: '#ff2244'}}>✓</i> CPU High Priority Kilidi</li>
                <li><i style={{color: '#ff2244'}}>✓</i> Timer Resolution 0.5ms</li>
                <li><i style={{color: '#ff2244'}}>✓</i> Ağ Optimizasyonları (Sıfır Gecikme)</li>
              </ul>"""

new_pro = """              <ul className="feature-list">
                <li><i>✓</i> Ücretsiz Sürümdeki Tüm Özellikler</li>
                <li><i style={{color: '#ff2244'}}>✓</i> Valorant, CS2, Fortnite Esport Modu</li>
                <li><i style={{color: '#ff2244'}}>✓</i> HPET & Core Parking Kapatma</li>
                <li><i style={{color: '#ff2244'}}>✓</i> MSI Mode (GPU) & Raw Mouse Input</li>
                <li><i style={{color: '#ff2244'}}>✓</i> Düşük Gecikmeli Ağ ve Gaming DNS</li>
                <li><i style={{color: '#ff2244'}}>✓</i> Timer Resolution (0.5ms Tepki Süresi)</li>
              </ul>"""

content = content.replace(old_free, new_free)
content = content.replace(old_pro, new_pro)

with open(filepath, "w", encoding="utf-8") as f:
    f.write(content)

print("Features updated in page.tsx")
