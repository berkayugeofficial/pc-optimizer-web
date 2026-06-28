import os

filepath = r"C:\Users\berka\.gemini\antigravity\scratch\pc-optimizer-web\src\app\page.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

# Update title
content = content.replace('PC Optimizer PRO</span>', 'PC Optimizer PRO v2.0</span>')
content = content.replace('Oyuncular ve profesyoneller için', 'v2.0 Çıktı! Oyuncular ve profesyoneller için')

# Update Free Tier features
old_free = """                <li className="disabled"><i>×</i> Oyun Sunucuları Ping Testi (Kilitli)</li>
                <li className="disabled"><i>×</i> E-Spor Oyun Profilleri (Kilitli)</li>
                <li className="disabled"><i>×</i> Derin Kayıt Defteri Enjeksiyonu (Kilitli)</li>"""
new_free = """                <li className="disabled"><i>×</i> Oyun Sunucuları Ping Testi (Kilitli)</li>
                <li className="disabled"><i>×</i> Akıllı Masaüstü Düzenleyici (Kilitli)</li>
                <li className="disabled"><i>×</i> E-Spor Oyun Profilleri (Kilitli)</li>
                <li className="disabled"><i>×</i> Derin Kayıt Defteri Enjeksiyonu (Kilitli)</li>"""
content = content.replace(old_free, new_free)

# Update PRO Tier features
old_pro = """              <ul className="feature-list">
                <li><i>✓</i> Ücretsiz Sürümdeki Tüm Özellikler</li>
                <li><i style={{color: '#ff2244'}}>✓</i> Oyun Sunucuları Ping Testi</li>"""
new_pro = """              <ul className="feature-list">
                <li><i>✓</i> Ücretsiz Sürümdeki Tüm Özellikler</li>
                <li><i style={{color: '#ff2244'}}>✓</i> Seçmeli Akıllı Masaüstü Düzenleyici</li>
                <li><i style={{color: '#ff2244'}}>✓</i> Oyun Sunucuları Ping Testi</li>"""
content = content.replace(old_pro, new_pro)

with open(filepath, "w", encoding="utf-8") as f:
    f.write(content)
print("Website updated to v2.0.")
