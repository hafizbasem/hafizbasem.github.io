# Royal MICE — OSINT İstihbarat & Excel CRM Paneli

İstanbul odaklı, öncelikli olarak **Arap/Körfez**, ardından **yabancı bölgesel** ve **dev olmayan orta ölçekli Türk** firmalarını çapraz OSINT yöntemleriyle takip etmek ve satır-satır yönetmek için sıfır bağımlılıklı **GitHub Pages uyumlu** CRM web uygulaması.

## Özellikler
- **Excel'den Daha İyi Satır-Satır Görünüm:** Donmuş başlıklar, tüm sütunlarda anlık arama, segment/durum/skor/WhatsApp Business filtreleme ve sıralama.
- **360° İstihbarat Çekmecesi:** Her satırda tıklanabilir OSINT kanıt zinciri, teknik prodüksiyon ihtiyacı ve **Arapça / Türkçe / İngilizce** tek tık `wa.me` / `mailto:` açılış mesajı.
- **18 Çapraz OSINT & Canlı Dork Başlatıcı:** Hedef mekan, şirket veya domain girilerek tüm Google Dork, Meta Ad Library, `crt.sh` ve Wayback Machine sorguları tek tıkla açılır.
- **CSV (Excel UTF-8 BOM) & JSON Senkronizasyonu:** Toplanan listeleri Excel'de sorunsuz açılan CSV olarak indirir veya ajanların ürettiği CSV/JSON dosyalarını doğrudan tabloya aktarır.

## GitHub'a Yükleme ve Ücretsiz Yayınlama (GitHub Pages)
1. Yeni bir GitHub reposu açın (ör. `royal-mice-crm`).
2. Bu klasörün içindeki dosyaları gönderin:
   ```bash
   cd royal-mice-crm
   git init
   git add .
   git commit -m "feat: Royal MICE OSINT CRM paneli"
   git branch -M main
   git remote add origin https://github.com/KULLANICI_ADINIZ/royal-mice-crm.git
   git push -u origin main
   ```
3. GitHub repo ayarlarından **Settings → Pages → Source: Deploy from a branch (`main` / `/ (root)`)** seçin. Ekibiniz saniyeler içinde canlı link üzerinden kullanabilir.

> **Not:** `data/leads.json` içindeki ilk 5 kayıt yalnızca veri yapısını göstermek için `[ÖRNEK ŞABLON]` olarak işaretlenmiştir. Paneldeki **Şablonları Temizle** butonuyla tek tıkla silebilir ve gerçek tarama verilerinizi yükleyebilirsiniz.
