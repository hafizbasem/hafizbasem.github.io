const STORAGE_KEY = 'royal_mice_crm_leads_v1';
const STATUSES = ['Yeni Keşif', 'Doğrulandı', 'WhatsApp Atıldı', 'Mail Atıldı', 'Görüşmede', 'Teklif Verildi', 'Arşiv'];

// Fallback data if opened directly via file:// without a local HTTP server
const FALLBACK_LEADS = [
  {
    id: 'demo-001',
    isTemplate: true,
    score: 94,
    company: 'Al-Noor Real Estate & Investment Group [ÖRNEK ŞABLON]',
    country: 'BAE (Dubai)',
    language: 'Arapça / İngilizce',
    segment: 'P0-ARAP',
    vertical: 'Gayrimenkul & Yatırım Roadshow',
    companySize: '65 çalışan',
    eventTitle: 'Istanbul Luxury Property & Citizenship Forum',
    eventDate: '2026-10 / Yıllık (Son 24 ayda 2 kez)',
    venue: 'Hilton Istanbul Bomonti',
    frequency: 'Yılda 2x',
    contactName: 'Tariq Al-Mansoor (Örnek)',
    contactTitle: 'Head of Events & Investor Relations',
    email: 'events@example-alnoor.ae',
    emailVerified: true,
    whatsapp: '+971500000001',
    waBusiness: true,
    sources: [
      { label: 'Meta Ad Library (Aktif Reklam)', url: 'https://www.facebook.com/ads/library/' },
      { label: 'Afiş OCR + QR Kod', url: 'https://www.royalmice.net' },
      { label: 'Otel Geotag İzi', url: 'https://www.instagram.com/' }
    ],
    productionNeed: 'P2.6 LED sahne, AR-TR-EN simultane tercüme, VIP havalimanı transferi ve otel blokajı',
    hookAr: 'مرحباً أستاذ طارق، شاهدنا فعاليتكم الأخيرة في إسطنبول ونسعد بدعمكم في التجهيز الكامل (شاشات LED، ترجمة فورية، وإدارة القاعة والفنادق) لملتقاكم القادم في إسطنبول.',
    hookTr: "Hilton Bomonti'deki son yatırımcı forumunuzda sahne LED ve AR-TR simultane paketiyle tek elden destek teklif et.",
    status: 'Doğrulandı',
    notes: "Bu satır veri şemasını göstermek için örnek şablondur. Gerçek tarama CSV/JSON yüklendiğinde 'Şablonları Temizle' ile kaldırılabilir."
  },
  {
    id: 'demo-002',
    isTemplate: true,
    score: 89,
    company: 'Riyadh Aesthetic & Medical Academy [ÖRNEK ŞABLON]',
    country: 'Suudi Arabistan (Riyad)',
    language: 'Arapça',
    segment: 'P0-ARAP',
    vertical: 'Sağlık Turizmi & Medikal Akademi',
    companySize: '40 çalışan',
    eventTitle: 'MENA Aesthetic Hands-On Istanbul Workshop',
    eventDate: '2026-06 & 2025-11',
    venue: 'Pullman Istanbul Hotel & Convention Center',
    frequency: 'Yılda 2x',
    contactName: 'Dr. Salma Al-Harbi (Örnek)',
    contactTitle: 'Academic Program Coordinator',
    email: 'coord@example-riyadhmed.sa',
    emailVerified: true,
    whatsapp: '+966500000002',
    waBusiness: true,
    sources: [
      { label: 'Tercüman LinkedIn Paylaşımı', url: 'https://www.linkedin.com/' },
      { label: 'Jotform Kayıt Formu', url: 'https://www.jotform.com/' }
    ],
    productionNeed: 'Canlı demo kamera yayını + LED ekran, medikal simultane tercüme, sertifika töreni sahnesi',
    hookAr: 'السلام عليكم دكتورة سلمى، لاحظنا تنظيمكم لورش العمل الطبية في إسطنبول ونوفر لكم في Royal MICE تجهيز القاعات وشاشات العرض والترجمة الفورية الطبية بالكامل.',
    hookTr: "Önceki workshop'ta medikal kamera-ekran yansıtma ve AR-TR tercüme ihtiyacı tespit edildi.",
    status: 'Yeni Keşif',
    notes: 'Örnek Şablon — Tercüman portföyü + Jotform çaprazlaması senaryosu.'
  },
  {
    id: 'demo-003',
    isTemplate: true,
    score: 82,
    company: 'Bosphorus MENA Business Council [ÖRNEK ŞABLON]',
    country: 'Katar / Ürdün',
    language: 'Arapça / İngilizce',
    segment: 'P0-ARAP',
    vertical: 'İş Konseyi & B2B Matchmaking',
    companySize: '28 çalışan',
    eventTitle: 'Arab-Turkish Trade & Logistics Summit',
    eventDate: '2026-09 (Bayt.com Erken İlan)',
    venue: 'CVK Park Bosphorus / Boğaz Galası',
    frequency: 'Yıllık',
    contactName: 'Khaled Al-Kuwari (Örnek)',
    contactTitle: 'General Coordinator',
    email: 'khaled@example-menacouncil.org',
    emailVerified: true,
    whatsapp: '+974500000003',
    waBusiness: true,
    sources: [
      { label: 'Zawya Basın Bülteni', url: 'https://www.zawya.com/' },
      { label: 'İş İlanı (Event Coord Istanbul)', url: 'https://www.bayt.com/' }
    ],
    productionNeed: 'B2B masa düzeni, 4 dilli simultane kabin, Boğaz gala yemeği prodüksiyonu, protokol karşılama',
    hookAr: 'أستاذ خالد، تابعنا إعلانكم للملتقى التجاري في إسطنبول، بصفتنا فريقاً عربياً مقره إسطنبول نقدم إدارة متكاملة من الحجوزات الفندقية حتى تجهيز المؤتمر بالكامل.',
    hookTr: 'Erken uyarı: İstanbul için etkinlik koordinatörü ilanı açık — teklif için en sıcak dönem.',
    status: 'Görüşmede',
    notes: 'Örnek Şablon — Erken uyarı iş ilanı + Arap basın bülteni senaryosu.'
  },
  {
    id: 'demo-004',
    isTemplate: true,
    score: 76,
    company: 'Eurasia FinTech Connect [ÖRNEK ŞABLON]',
    country: 'Birleşik Krallık / Kazakistan',
    language: 'İngilizce / Rusça',
    segment: 'P1-YABANCI',
    vertical: 'Fintech & E-İhracat Zirvesi',
    companySize: '95 çalışan',
    eventTitle: 'Eurasia Payments & Partner Meetup',
    eventDate: '2026-05 (Luma + Sponsor PDF)',
    venue: 'Swissôtel The Bosphorus',
    frequency: 'Yılda 1-2x',
    contactName: 'Elena Volkova (Örnek)',
    contactTitle: 'Head of Partnerships & Events',
    email: 'elena@example-eurasiafintech.co.uk',
    emailVerified: true,
    whatsapp: '+447700000004',
    waBusiness: false,
    sources: [
      { label: 'Lu.ma Organizatör Geçmişi', url: 'https://lu.ma/' },
      { label: 'crt.sh Subdomain (istanbul.)', url: 'https://crt.sh/' }
    ],
    productionNeed: 'Fuar standı/bölme kurulumu, LED arka plan, kayıt desk ve medya/aftermovie ekibi',
    hookAr: 'Hello Elena, we noticed your recurring Istanbul partner meetups on Luma and would love to support your upcoming Swissôtel production.',
    hookTr: "Subdomain 'istanbul.' üzerinden yıllık döngü tespit edildi; İngilizce/Rusça saha prodüksiyon desteği öner.",
    status: 'Mail Atıldı',
    notes: 'Örnek Şablon — Luma + crt.sh subdomain arkeolojisi senaryosu.'
  },
  {
    id: 'demo-005',
    isTemplate: true,
    score: 71,
    company: 'Anatolia Derma & Medikal Cihazlar A.Ş. [ÖRNEK ŞABLON]',
    country: 'Türkiye (İstanbul / Ankara)',
    language: 'Türkçe / İngilizce',
    segment: 'P2-TR',
    vertical: 'Medikal & Estetik Bayi Toplantısı',
    companySize: '140 çalışan',
    eventTitle: 'Ulusal Hekim & Bayi Lansman Gecesi',
    eventDate: '2026-04 (Fuar Yan Etkinliği)',
    venue: 'Wyndham Grand Istanbul Levent',
    frequency: 'Yılda 1-2x',
    contactName: 'Selin Kaya (Örnek)',
    contactTitle: 'Pazarlama ve Etkinlik Müdürü',
    email: 'selin.kaya@example-anatoliaderma.com.tr',
    emailVerified: true,
    whatsapp: '+905300000005',
    waBusiness: true,
    sources: [
      { label: 'Fuar Katılımcı PDF', url: 'https://www.ifm.com.tr/' },
      { label: 'YouTube Aftermovie Analizi', url: 'https://www.youtube.com/' }
    ],
    productionNeed: 'Geçen yıl projeksiyon kullanılmış; bu yıl yüksek parlaklıklı LED duvar + sahne dekoru + fotoğraf/video',
    hookAr: 'Selin Hanım merhaba, geçen yılki lansman videonuzda sahne ekranının salona göre küçük kaldığını gördük; bu yılki bayi buluşmanız için P2.6 LED + tam sahne paketi hazırlayabiliriz.',
    hookTr: "Aftermovie'de zayıf projeksiyon tespit edildi — doğrudan LED + sahne yükseltme teklifi.",
    status: 'WhatsApp Atıldı',
    notes: 'Örnek Şablon — Fuar katılımcı listesi + Aftermovie zayıf prodüksiyon sinyali.'
  }
];

const OSINT_METHODS = [
  { id: 1, layer: 'Katman A · Mekan & Tedarikçi', title: '1. Alt Yüklenici & Tercüman Portföyü Avı', desc: 'Simultane tercüman, VIP transfer, hostes ve fotoğrafçıların paylaştığı geçmiş işlerden asıl müşteri firmayı çıkarır.', template: 'site:linkedin.com/posts "{target}" ("ترجمة فورية" OR "simultane" OR "VIP transfer" OR "simultaneous")', engine: 'google' },
  { id: 2, layer: 'Katman A · Mekan & Tedarikçi', title: '2. Kongre Otelleri Tersine Geotag', desc: 'İstanbul otel ve kongre salonlarında yapılmış Arapça/İngilizce etkinlik paylaşımlarını bulur.', template: 'site:instagram.com "{target}" ("مؤتمر" OR "ملتقى" OR "summit" OR "conference")', engine: 'google' },
  { id: 3, layer: 'Katman A · Mekan & Tedarikçi', title: '3. Boğaz Yalıları & VIP Gala İzleri', desc: 'Esma Sultan, Sait Halim Paşa, Çırağan ve VIP teknelerdeki kapalı yabancı/Arap kurumsal galalarını yakalar.', template: '("{target}" OR "Esma Sultan" OR "Sait Halim" OR "Bosphorus") ("Gala Dinner" OR "حفل عشاء" OR "VIP") "{city}"', engine: 'google' },
  { id: 4, layer: 'Katman A · Mekan & Tedarikçi', title: '4. Üniversite Teknopark & Kongre Salonları', desc: 'Özel sektör + üniversite ortak zirvelerinin sponsor ve organizatör şirketlerini çıkarır.', template: '("{city}" "Üniversitesi" OR "Teknopark") ("Zirve" OR "Kongre" OR "Summit") "Sponsor"', engine: 'google' },
  { id: 5, layer: 'Katman A · Mekan & Tedarikçi', title: '5. Fuar Katılımcı & Yan Etkinlik PDF Avı', desc: 'İFM/TÜYAP fuar kataloglarından Körfez ve yabancı katılımcı listelerini indirilebilir PDF olarak yakalar.', template: 'filetype:pdf "{city}" ("Exhibitors" OR "Katılımcı Listesi" OR "العارضين") ("UAE" OR "Saudi" OR "Qatar")', engine: 'google' },
  { id: 6, layer: 'Katman B · Erken Uyarı', title: '6. İş İlanı Erken Uyarı Radarı (2-4 Ay Önce)', desc: 'Etkinlikten aylar önce Event Coordinator veya Arapça tercüman arayan firmaları yakalar.', template: '("منسق فعاليات" OR "Event Coordinator" OR "Events Manager") "{city}" (site:linkedin.com/jobs OR site:bayt.com OR site:wuzzuf.net)', engine: 'google' },
  { id: 7, layer: 'Katman B · Erken Uyarı', title: '7. Meta Reklam Kütüphanesi Canlı Bütçe Tuzağı', desc: 'Şu an İstanbul etkinliği için reklam çıkan ve sayfasında WhatsApp butonu olan şirketleri açar.', template: 'https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=TR&q={city}%20مؤتمر', engine: 'direct' },
  { id: 8, layer: 'Katman B · Erken Uyarı', title: '8. Arapça Afiş & QR Kod İzi', desc: 'Metinde numara yazmayan, WhatsApp hattını görselin/QR kodun içine gömen Arapça afiş paylaşımlarını toplar.', template: 'site:instagram.com "{city}" ("مؤتمر" OR "ملتقى" OR "ورشة عمل") ("للتسجيل" OR "واتساب" OR "wa.me")', engine: 'google' },
  { id: 9, layer: 'Katman C · Arap Medyası', title: '9. Arapça Basın Bülteni Ağları (Zawya / AETOSWire)', desc: 'Türk medyasında çıkmayan Körfez/Mısır menşeli İstanbul çalıştay ve imza töreni haberlerini bulur.', template: '(site:zawya.com OR site:aetoswire.com OR site:mubasher.info) ("{city}" OR "إسطنبول") ("conference" OR "forum" OR "مؤتمر" OR "ملتقى")', engine: 'google' },
  { id: 10, layer: 'Katman C · Arap Medyası', title: '10. Arapça Vlog & Sponsor Duvarı Taraması', desc: 'YouTube/TikTok iş insanı vloglarındaki sahne arkası sponsor panolarını hedefler.', template: 'site:youtube.com ("مؤتمر في إسطنبول" OR "ملتقى إسطنبول" OR "{target}") (2025 OR 2026)', engine: 'google' },
  { id: 11, layer: 'Katman C · Arap Medyası', title: '11. Telegram İş Kanalları & İş Konseyleri', desc: 'Arap-Türk iş konseyi heyetleri ve kamuya açık Telegram duyuru izlerini tarar.', template: '(site:t.me OR "DEİK" OR "MÜSİAD" OR "مجلس الأعمال") ("إسطنبول" OR "{city}") ("وفد" OR "ملتقى" OR "B2B")', engine: 'google' },
  { id: 12, layer: 'Katman C · Arap Medyası', title: '12. Sertifika & Akreditasyon Törenleri', desc: 'Medikal board, İslami finans, koçluk akademilerinin İstanbul mezuniyet/sertifika gecelerini yakalar.', template: '("{city}" OR "إسطنبول") ("حفل تخرج" OR "تسليم شهادات" OR "Certification Ceremony") ("wa.me" OR "@")', engine: 'google' },
  { id: 13, layer: 'Katman D · Teknik Arkeoloji', title: '13. Gizli Kayıt Formları & Linktree İzleri', desc: 'Web sitesi açmadan Google Forms, Jotform veya Linktree üzerinden kayıt ve WhatsApp toplayanları bulur.', template: '(site:docs.google.com/forms OR site:form.jotform.com OR site:tally.so OR site:linktr.ee) ("{city}" OR "إسطنبول") ("مؤتمر" OR "Summit" OR "Event")', engine: 'google' },
  { id: 14, layer: 'Katman D · Teknik Arkeoloji', title: '14. SSL Sertifika Şeffaflığı (crt.sh)', desc: 'Hedef domainin ana siteden gizlenen events., summit., istanbul. alt alan adlarını SSL kayıtlarından çıkarır.', template: 'https://crt.sh/?q=%25.{target}', engine: 'direct' },
  { id: 15, layer: 'Katman D · Teknik Arkeoloji', title: '15. Wayback Machine Geçmiş Etkinlik Arkeolojisi', desc: 'Silinmiş eski etkinlik kayıt sayfalarını geri getirip tarih döngüsünü ve organizatör mailini çıkarır.', template: 'https://web.archive.org/web/*/{target}/*', engine: 'direct' },
  { id: 16, layer: 'Katman D · Teknik Arkeoloji', title: '16. GTM / Pixel ID Tersine Eşleştirme', desc: 'Sponsorluk broşürlerinde veya yan etkinlik sitelerinde ortak analitik izi taşıyan kardeş siteleri dorklar.', template: 'filetype:pdf "{target}" ("Sponsorship" OR "رعاية" OR "Brochure") ("@" OR "wa.me")', engine: 'google' },
  { id: 17, layer: 'Katman D · Teknik Arkeoloji', title: '17. 10times / Luma / Eventbrite Organizatör Geçmişi', desc: 'Son 24 ayda İstanbulda 2+ kez etkinlik açmış orta ölçekli düzenleyici profillerini çıkarır.', template: '(site:eventbrite.com OR site:lu.ma OR site:10times.com) "{city}" ("Summit" OR "Forum" OR "Conference")', engine: 'google' },
  { id: 18, layer: 'Katman D · Teknik Arkeoloji', title: '18. Zayıf Prodüksiyon (Aftermovie) Yükseltme Avı', desc: 'Küçük projeksiyon veya tercümesiz etkinlik yapan firmalara doğrudan LED+sahne kancası üretir.', template: '("bayi toplantısı" OR "annual summit" OR "حفل سنوي") "{city}" ("{target}" OR "hotel") -holding', engine: 'google' }
];

const AGENTS = [
  { name: 'Koordinatör Ajan', desc: '18 yöntemi 4 paralel dalgada dağıtır, tekrarları eler, CRM JSON/CSV üretir.' },
  { name: 'Ajan 1 · Mekan & Tedarikçi', desc: 'Otel/yalı geotagleri ve tercüman/transfer portföylerinden gizli müşteriyi çeker.' },
  { name: 'Ajan 2 · Etkinlik, Fuar & İlan', desc: '10times, Luma, Eventbrite, Fuar PDF ve Bayt/Wuzzuf erken ilanlarını tarar.' },
  { name: 'Ajan 3 · Arap Medya & Reklam', desc: 'Meta Ad Library, Zawya, Arapça vloglar ve Telegram duyuru izlerini toplar.' },
  { name: 'Ajan 4 · Teknik Arkeolog', desc: 'crt.sh/subfinder, Wayback Machine, GTM/Pixel ve gizli Jotform/Google Formları kazır.' },
  { name: 'Ajan 5 · Afiş OCR & QR', desc: 'Arapça posterlerdeki gömülü telefonları, QR URLlerini ve sponsor logolarını okur.' },
  { name: 'Ajan 6 · Çarpan Ajanı', desc: 'Her etkinlikten konuşmacı ve sponsor olan 10–20 bağlı firmayı zincirleme çıkarır.' },
  { name: 'Ajan 7 · Karar Verici Grafiği', desc: 'Event/Marketing/Ops yöneticisi adını, e-posta kalıbını ve wa.me hattını çıkarır.' },
  { name: 'Ajan 8 · Doğrulama & Eleme', desc: 'Dev holdingleri eler, 2+ bağımsız kaynak ve MX/WhatsApp Business kontrolü yapar.' },
  { name: 'Ajan 9 · Kanca & CRM Sync', desc: 'Her firma için AR/TR/EN satış açılış cümlesini üretir ve bu panele yazar.' }
];

const GITHUB_TOOLS = [
  { repo: 'firecrawl/firecrawl', lang: 'TypeScript', role: 'AI Web & PDF Çıkarıcı', desc: 'Etkinlik sayfalarını ve PDF broşürleri temiz JSON/Markdown formatına dönüştürür.', url: 'https://github.com/firecrawl/firecrawl' },
  { repo: 'unclecode/crawl4ai', lang: 'Python', role: 'Ajanlı Asenkron Crawler', desc: 'Çoklu ajan akışları için yüksek hızlı açık kaynak web kazıma motoru.', url: 'https://github.com/unclecode/crawl4ai' },
  { repo: 'ScrapeGraphAI/Scrapegraph-ai', lang: 'Python', role: 'Şemalı Veri Çıkarma', desc: 'Doğal dil şemasıyla sayfalardan organizatör, tarih, mail ve WhatsApp alanlarını çeker.', url: 'https://github.com/ScrapeGraphAI/Scrapegraph-ai' },
  { repo: 's0md3v/Photon', lang: 'Python', role: 'Hızlı OSINT Crawler', desc: 'Hedef sitedeki tüm e-postaları, sosyal hesapları ve PDF bağlantılarını çıkarır.', url: 'https://github.com/s0md3v/Photon' },
  { repo: 'projectdiscovery/subfinder', lang: 'Go', role: 'Pasif Subdomain Keşfi', desc: 'events., summit., istanbul. gibi gizli alt alan adlarını pasif kaynaklardan tespit eder.', url: 'https://github.com/projectdiscovery/subfinder' },
  { repo: 'laramies/theHarvester', lang: 'Python', role: 'Domain & E-posta OSINT', desc: 'Kamuya açık kaynaklardan kurumsal e-posta ve çalışan isimlerini toplar.', url: 'https://github.com/laramies/theHarvester' },
  { repo: 'smicallef/spiderfoot', lang: 'Python', role: 'Çoklu OSINT Korelasyonu', desc: 'DNS, sertifika, sosyal medya ve açık kaynak izlerini tek grafikte birleştirir.', url: 'https://github.com/smicallef/spiderfoot' },
  { repo: 'm3n0sd0n4ld/GooFuzz', lang: 'Shell', role: 'Dorking Otomasyonu', desc: 'Sponsor PDFleri, Google/Jotform sayfaları ve wa.me linklerini otomatik tarar.', url: 'https://github.com/m3n0sd0n4ld/GooFuzz' },
  { repo: 'Fr6ey/DorkRunner', lang: 'Python', role: 'Çoklu Motor Dork Aracı', desc: 'Google ve DuckDuckGo üzerinden toplu OSINT dork sorguları çalıştırır.', url: 'https://github.com/Fr6ey/DorkRunner' },
  { repo: 'JaidedAI/EasyOCR', lang: 'Python', role: 'Arapça Afiş OCR', desc: 'Arapça dahil 80+ dilde afiş görsellerinin içindeki telefon ve metinleri okur.', url: 'https://github.com/JaidedAI/EasyOCR' },
  { repo: 'PaddlePaddle/PaddleOCR', lang: 'Python', role: 'Belge & Tablo OCR', desc: 'PDF katalog ve görselleri yapılandırılmış veri tablosuna dönüştürür.', url: 'https://github.com/PaddlePaddle/PaddleOCR' },
  { repo: 'hiroi-sora/Umi-OCR', lang: 'Python', role: 'Offline OCR & QR Okuyucu', desc: 'Toplu afiş tarama ve gömülü QR kodlardan kayıt URLsi çıkarma aracı.', url: 'https://github.com/hiroi-sora/Umi-OCR' },
  { repo: 'instaloader/instaloader', lang: 'Python', role: 'Instagram Metadata & Bio', desc: 'Kamuya açık profil açıklamaları, linkler ve etkinlik gönderilerini indirir.', url: 'https://github.com/instaloader/instaloader' },
  { repo: 'bernsteining/instaloctrack', lang: 'Python', role: 'Mekan Geotag Takibi', desc: 'Instagram profil ve konum etiketlerini harita/JSON formatında analiz eder.', url: 'https://github.com/bernsteining/instaloctrack' },
  { repo: 'mvanhorn/last30days-skill', lang: 'Python', role: 'Sosyal Sinyal Motoru', desc: 'Son 30 günde sosyal platformlardaki canlı etkinlik konuşmalarını yakalar.', url: 'https://github.com/mvanhorn/last30days-skill' },
  { repo: 'thomasjjj/tg-keyword-trends', lang: 'Python', role: 'Telegram Anahtar Kelime', desc: 'Üye olunan kamuya açık Telegram duyuru kanallarında etkinlik sinyali arar.', url: 'https://github.com/thomasjjj/tg-keyword-trends' },
  { repo: 'Mahanaicoach/google-maps-scraper-kit', lang: 'Python', role: 'Harita & Reklam Sinyali', desc: 'İşletme telefonu, mail, sosyal link ve aktif reklam bilgisini CSVye döker.', url: 'https://github.com/Mahanaicoach/google-maps-scraper-kit' },
  { repo: 'ShamanIsBack/b2b-prospector', lang: 'Python', role: 'B2B Karar Verici Bulucu', desc: 'Kamuya açık arama sonuçlarından B2B karar vericileri bulup kaynakla puanlar.', url: 'https://github.com/ShamanIsBack/b2b-prospector' },
  { repo: 'walookup/whatsapp-bulk-business-api', lang: 'Python', role: 'WhatsApp Business Doğrulama', desc: 'Telefon numaralarının aktif WhatsApp Business kaydını toplu doğrular.', url: 'https://github.com/walookup/whatsapp-bulk-business-api' }
];

const ISTANBUL_VENUES = [
  { cluster: 'Kongre Vadisi (Harbiye/Şişli)', name: 'İstanbul Kongre Merkezi (ICC)', verify: 'ICVB + Resmi Site (HTTP 200)', capacity: '3.705 kişilik oditoryum, 16.000+ m² sergi, 115 toplantı odası', url: 'https://www.iccistanbul.com/' },
  { cluster: 'Kongre Vadisi (Harbiye/Şişli)', name: 'İstanbul Lütfi Kırdar (ICEC)', verify: 'ICVB + Resmi Site (HTTP 200)', capacity: '2.000 kişilik oditoryum, 7.000+ m² sergi, 27 salon', url: 'https://www.icec.org/' },
  { cluster: 'Kongre Vadisi (Harbiye/Şişli)', name: 'Grand Cevahir Hotel & Convention Center', verify: 'ICVB Resmi Üye', capacity: '1.013 kişilik balo salonu, 22 toplantı odası', url: 'https://www.icvb.org.tr/convention-exhibition-centers/' },
  { cluster: 'Haliç Bölgesi', name: 'Haliç Kongre Merkezi', verify: 'ICVB + Resmi Site (HTTP 200)', capacity: '3.008 kişilik oditoryum, 102.000 m² toplam (86.000 m² kapalı)', url: 'https://www.halic.com/' },
  { cluster: 'Haliç Bölgesi', name: 'Tersane Istanbul & Rixos Tersane', verify: 'ICVB + Resmi Site (HTTP 200)', capacity: 'Yeni nesil Haliç dev etkinlik & kongre kompleksi', url: 'https://www.tersaneistanbul.com.tr/' },
  { cluster: 'Havalimanı & Fuar Kümesi', name: 'İstanbul Fuar Merkezi (İFM)', verify: 'ICVB + Resmi Site (HTTP 200)', capacity: '162.000 m² alan, 98.000 m² kiralanabilir, 11 hol', url: 'https://www.ifm.com.tr/' },
  { cluster: 'Havalimanı & Fuar Kümesi', name: 'CNR EXPO', verify: 'ICVB Resmi Dizini', capacity: '150.000 m² kapalı + 120.000 m² açık alan, 8 hol', url: 'https://www.icvb.org.tr/convention-exhibition-centers/' },
  { cluster: 'Batı (Beylikdüzü)', name: 'TÜYAP Fuar ve Kongre Merkezi & Tüyap Palas', verify: 'ICVB + Resmi Site (HTTP 200)', capacity: 'TÜYAP MICE AND MORE + bitişik kongre oteli', url: 'https://www.tuyap.com.tr/' },
  { cluster: 'İş Hattı Otelleri (Levent/Şişli)', name: 'Wyndham Grand İstanbul Levent', verify: 'Resmi Site (HTTP 200)', capacity: 'Levent iş merkezinde doğrudan kongre merkezli 5★ otel', url: 'https://www.wyndhamgrandlevent.com/' },
  { cluster: 'İş Hattı Otelleri (Şişli/Zorlu)', name: 'Fairmont Quasar & Raffles Istanbul', verify: 'Resmi Siteler (HTTP 200)', capacity: 'VIP yatırımcı geceleri ve lüks kurumsal lansmanlar', url: 'https://www.fairmont.com/istanbul/' },
  { cluster: 'Kongre Vadisi & Taksim Otelleri', name: 'Elite World Taksim / Comfy & CVK Park Bosphorus', verify: 'ICVB + Resmi Site', capacity: 'Arap/sağlık turizmi gruplarının en yoğun konferans otelleri', url: 'https://www.eliteworldhotels.com.tr/' },
  { cluster: 'Kongre Vadisi Otelleri (ICVB)', name: 'Hilton Bosphorus, Grand Hyatt, Divan, Marriott Şişli, Conrad, Hilton Maslak', verify: 'ICVB Resmi 5★ Listesi', capacity: 'Merkezi toplantı, bayi & kongre otelleri kümesi', url: 'https://www.icvb.org.tr/accommodation/' },
  { cluster: 'Boğaz Otelleri (VIP Heyet)', name: 'Çırağan Palace Kempinski, Mandarin Oriental, Swissôtel, Shangri-La, Grand Tarabya', verify: 'ICVB + Resmi Siteler (HTTP 200)', capacity: 'Üst segment VIP Arap heyet & gala yemekleri', url: 'https://www.kempinski.com/en/ciragan-palace' },
  { cluster: 'Havalimanı / Ataköy / Haliç Otelleri', name: 'WOW İstanbul Hotels, Hyatt Regency Ataköy, Sheraton Ataköy, Mövenpick Golden Horn, Windsor', verify: 'ICVB + WOW Resmi Site', capacity: 'Fuar haftası yan etkinlik & hekim kongreleri', url: 'https://www.wowhotelsistanbul.com/' },
  { cluster: 'Anadolu Yakası', name: 'Crowne Plaza İstanbul-Asia & DasDas (Ataşehir)', verify: 'ICVB + DasDas (HTTP 200)', capacity: 'Sabiha Gökçen / Teknopark İstanbul & Anadolu sahne/konferans', url: 'https://www.dasdas.com.tr/' },
  { cluster: 'Tarihi Gala & Sıra Dışı Mekanlar', name: 'Yerebatan & Binbirdirek Sarnıcı, Dolmabahçe, Beylerbeyi, Rahmi Koç Müzesi, Portaxe, Cemile Sultan', verify: 'ICVB Unusual Venues + HTTP 200', capacity: 'Kapalı yabancı heyet gala yemekleri ve ödül törenleri', url: 'https://www.icvb.org.tr/unusual-venues/' },
  { cluster: 'Kültür, Sanat & Büyük Sahne', name: 'AKM, Zorlu PSM, Volkswagen Arena, Yapı Kredi bomontiada', verify: 'Resmi Siteler (HTTP 200)', capacity: 'Büyük lansman, ödül töreni, kültür ve teknoloji zirveleri', url: 'https://www.zorlupsm.com/' }
];

const ANTIGRAVITY_FEATURES = [
  { tag: 'Orkestrasyon', name: 'Dynamic Workflows (run_workflow / /run-workflow)', desc: 'Python scripti içinde phase(), parallel(), pipeline() ve agent(..., schema=...) ile 40+ mekanı ve 18 yöntemi eş zamanlı tarar; yapılandırılmış JSON çıktısı üretir.' },
  { tag: 'Maliyet & Zeka', name: 'Orchestrator Modeli + Flash/Pro Katmanları', desc: 'Yüksek hacimli ön taramayı Flash Lite/Flash katmanında hızlı yapar; karmaşık çapraz doğrulama ve Arapça kanca yazımını Orchestrator planner/executor yürütür.' },
  { tag: 'Tarayıcı Otomasyonu', name: 'Built-in Browser Subagent (/browser)', desc: 'Paralel sekmelerde lu.ma, 10times ve bot korumalı otel etkinlik takvimlerini okur; giriş duvarında Stop/devral akışı sunar (CAPTCHA atlamaz).' },
  { tag: '7/24 Radar', name: 'Automations (builtin: schedule) & /schedule', desc: 'CRON_TZ=Europe/Istanbul ile haftalık/günlük otomatik tarama kurup yeni Meta reklamlarını, Bayt/Wuzzuf ilanlarını ve crt.sh alt alan adlarını yakalar.' },
  { tag: 'Bağlı MCP Gücü', name: 'Meta Ads Library + Gmail + Google Drive + DevTools MCP', desc: 'search_ads_archive ile canlı reklam verenleri çeker; bağlı Gmail/Drive eklentileriyle CRM çıktısını Drivea yedekler ve onaylı taslaklar açar.' },
  { tag: 'PDF & Yan Panel', name: 'Side Panel PDF Viewer + Quote (Ctrl+L) & VCS Review', desc: 'İndirilen fuar katılımcı PDFlerini yan panelde açıp seçili satırı Ctrl+L ile ajana alıntılar; Review/VCS panelinden leads.jsonı tek tıkla GitHuba pushlar.' },
  { tag: 'Kalite Kapısı', name: 'JSON Hooks, .agents/skills & Slash Komutları (/swarm, /goal, /learn)', desc: 'Her yeni CRM kaydında holding elemesi, E.164 numara ve 2+ kaynak şartını hooklarla otomatik denetler; /learn ile yeni dorkları kalıcı kılar.' },
  { tag: 'Bulut & Uzaktan', name: 'Remote Agents, Remote Control & Antigravity Python SDK', desc: 'antigravity.google.com üzerinden bilgisayar kapalıyken bile ajan çalıştırır; agy -p (headless) ve google-antigravity SDK ile harici GitHub araçlarını bağlar.' }
];

let leads = [];
let sortState = { key: 'score', dir: 'desc' };
let activeLeadId = null;

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function esc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove('show'), 2600);
}

function saveLeads() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  renderAll();
}

async function initLeads() {
  let fileLeads = null;
  try {
    const res = await fetch('data/leads.json?t=' + Date.now());
    if (res.ok) fileLeads = await res.json();
  } catch (_) { /* ignore */ }

  const savedRaw = localStorage.getItem(STORAGE_KEY);
  if (savedRaw) {
    try {
      const saved = JSON.parse(savedRaw);
      if (Array.isArray(fileLeads)) {
        const savedMap = new Map(saved.map((x) => [x.id, x]));
        let changed = false;
        const newReal = [];
        for (const fl of fileLeads) {
          if (fl.isTemplate) continue;
          const prev = savedMap.get(fl.id);
          if (!prev) {
            newReal.push(fl);
            changed = true;
          } else if (
            prev.contactName !== fl.contactName ||
            prev.whatsapp !== fl.whatsapp ||
            prev.email !== fl.email ||
            prev.notes !== fl.notes ||
            prev.whyTurkey !== fl.whyTurkey
          ) {
            savedMap.set(fl.id, { ...fl, status: prev.status || fl.status });
            changed = true;
          }
        }
        const hasOnlyTemplates = saved.length > 0 && saved.every((x) => x.isTemplate);
        const fileHasReal = fileLeads.some((x) => !x.isTemplate);
        if (hasOnlyTemplates && fileHasReal) {
          leads = fileLeads;
          saveLeads();
          return;
        }
        if (changed) {
          leads = [...newReal, ...Array.from(savedMap.values())];
          leads.sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0));
          saveLeads();
          return;
        }
      }
      leads = saved;
      renderAll();
      return;
    } catch (_) { /* ignore */ }
  }

  leads = Array.isArray(fileLeads) ? fileLeads : structuredClone(FALLBACK_LEADS);
  saveLeads();
}

function inferWhyTurkey(l) {
  if (l.whyTurkey) return l.whyTurkey;
  if (l.segment === 'P0-ARAP') return 'Arap/MENA yatırımcı ve heyetler için vizesiz/kolay erişim, 4 saat uçuş ve İslami/Arapça iş altyapısı.';
  if (l.segment === 'P1-YABANCI') return 'Avrupa-Asya-MENA ortak buluşma üssü (4 saatlik uçuş çemberi), güçlü kongre otelleri ve rekabetçi döviz maliyeti.';
  return 'İstanbul merkezli bayi ağı, fuar ekosistemi ve yıllık kurumsal toplantı geleneği.';
}

function cleanPhone(phone) {
  return String(phone || '').replace(/[^\d]/g, '');
}

function segmentBadge(seg) {
  if (seg === 'P0-ARAP') return '<span class="badge badge-gold">P0 · Arap/Körfez</span>';
  if (seg === 'P1-YABANCI') return '<span class="badge badge-blue">P1 · Yabancı</span>';
  return '<span class="badge badge-muted">P2 · Türkiye</span>';
}

function scorePill(score) {
  const n = Number(score) || 0;
  const cls = n >= 80 ? 'score-high' : n >= 65 ? 'score-mid' : 'score-low';
  return `<span class="score-pill ${cls}">${n}</span>`;
}

function getFilteredLeads() {
  const q = $('#searchInput').value.trim().toLowerCase();
  const seg = $('#filterSegment').value;
  const st = $('#filterStatus').value;
  const minScore = Number($('#filterMinScore').value) || 0;
  const waOnly = $('#filterWaOnly').checked;
  const foreign5YOnly = $('#filterForeign5Y').checked;

  const filtered = leads.filter((l) => {
    if (seg !== 'ALL' && l.segment !== seg) return false;
    if (st !== 'ALL' && l.status !== st) return false;
    if ((Number(l.score) || 0) < minScore) return false;
    if (waOnly && !l.waBusiness) return false;
    if (foreign5YOnly) {
      const isForeign = l.segment === 'P0-ARAP' || l.segment === 'P1-YABANCI' || l.isForeign5Y === true;
      if (!isForeign) return false;
    }
    if (q) {
      const hay = [
        l.company, l.country, l.language, l.vertical, l.eventTitle, l.venue, l.whyTurkey,
        l.contactName, l.contactTitle, l.email, l.whatsapp, l.productionNeed,
        l.hookTr, l.hookAr, (l.sources || []).map((s) => s.label).join(' ')
      ].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  filtered.sort((a, b) => {
    const k = sortState.key;
    const mul = sortState.dir === 'asc' ? 1 : -1;
    if (k === 'score') return ((Number(a.score) || 0) - (Number(b.score) || 0)) * mul;
    return String(a[k] || '').localeCompare(String(b[k] || ''), 'tr') * mul;
  });
  return filtered;
}

function renderKPIs() {
  const total = leads.length;
  const templates = leads.filter((l) => l.isTemplate).length;
  const arab = leads.filter((l) => l.segment === 'P0-ARAP').length;
  const foreign = leads.filter((l) => l.segment === 'P1-YABANCI').length;
  const tr = leads.filter((l) => l.segment === 'P2-TR').length;
  const wa = leads.filter((l) => cleanPhone(l.whatsapp).length >= 8).length;
  const hot = leads.filter((l) => (Number(l.score) || 0) >= 75).length;

  $('#kpiTotal').textContent = total;
  $('#kpiTemplateNote').textContent = templates > 0 ? `${templates} örnek şablon, ${total - templates} gerçek` : 'Tamamı gerçek kayıt';
  $('#kpiArab').textContent = arab;
  $('#kpiForeignTr').textContent = `${foreign} / ${tr}`;
  $('#kpiWa').textContent = wa;
  $('#kpiHot').textContent = hot;
}

function renderTable() {
  const list = getFilteredLeads();
  const tbody = $('#crmBody');
  $('#visibleCountInfo').textContent = `${list.length} / ${leads.length} firma gösteriliyor`;

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="16" style="text-align:center; padding:32px; color:var(--muted);">
      Eşleşen kayıt yok. Yeni firma ekleyebilir veya CSV/JSON içe aktarabilirsiniz.
    </td></tr>`;
    return;
  }

  tbody.innerHTML = list.map((l, idx) => {
    const waNum = cleanPhone(l.whatsapp);
    const waText = encodeURIComponent(l.hookAr || l.hookTr || '');
    const waLink = waNum ? `https://wa.me/${waNum}?text=${waText}` : '#';
    const sourcesHtml = (l.sources || []).map((s) =>
      `<a class="source-chip" href="${esc(s.url || '#')}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${esc(s.label)}</a>`
    ).join('');

    const statusOptions = STATUSES.map((st) =>
      `<option value="${esc(st)}" ${l.status === st ? 'selected' : ''}>${esc(st)}</option>`
    ).join('');

    return `<tr data-id="${esc(l.id)}">
      <td class="col-num">${idx + 1}</td>
      <td>${scorePill(l.score)}</td>
      <td>
        <span class="cell-title">${esc(l.company)}</span>
        <span class="cell-sub">${esc(l.companySize || '-')}</span>
        ${l.isTemplate ? '<span class="badge badge-template">ÖRNEK ŞABLON</span>' : ''}
      </td>
      <td>
        <span class="cell-title">${esc(l.country)}</span>
        <span class="cell-sub">${esc(l.language)}</span>
      </td>
      <td>${segmentBadge(l.segment)}</td>
      <td>${esc(l.vertical || '-')}</td>
      <td>
        <span class="cell-title">${esc(l.eventTitle)}</span>
        <span class="cell-sub">${esc(l.venue)} · ${esc(l.eventDate || '')}</span>
      </td>
      <td><span class="cell-sub" style="color:#e2e8f0;">${esc(l.whyTurkey || inferWhyTurkey(l))}</span></td>
      <td><span class="badge badge-emerald">${esc(l.frequency || '1-2x/yıl')}</span></td>
      <td>
        <span class="cell-title">${esc(l.contactName)}</span>
        <span class="cell-sub">${esc(l.contactTitle || '-')}</span>
      </td>
      <td>
        <span class="mono">${esc(l.email || '-')}</span>
        <div class="action-row">
          ${l.emailVerified ? '<span class="badge badge-emerald">MX ✓</span>' : ''}
          ${l.email ? `<button class="mini-btn" onclick="event.stopPropagation(); copyText('${esc(l.email)}', 'E-posta kopyalandı')">Kopyala</button>` : ''}
        </div>
      </td>
      <td>
        <span class="mono">${esc(l.whatsapp || '-')}</span>
        <div class="action-row">
          ${l.waBusiness ? '<span class="badge badge-emerald">WA Biz</span>' : ''}
          ${waNum ? `<a class="mini-btn wa" href="${waLink}" target="_blank" rel="noopener" onclick="event.stopPropagation()">WA Aç</a>` : ''}
          ${l.whatsapp ? `<button class="mini-btn" onclick="event.stopPropagation(); copyText('${esc(l.whatsapp)}', 'WhatsApp kopyalandı')">Kopyala</button>` : ''}
        </div>
      </td>
      <td><div class="source-chips">${sourcesHtml || '<span class="cell-sub">-</span>'}</div></td>
      <td><span class="cell-sub" style="color:var(--text);">${esc(l.productionNeed || '-')}</span></td>
      <td onclick="event.stopPropagation()">
        <select class="inline-status" data-status-id="${esc(l.id)}">${statusOptions}</select>
      </td>
      <td onclick="event.stopPropagation()">
        <span class="cell-sub" style="color:#cbd5e1;">${esc((l.hookTr || '').slice(0, 75))}${(l.hookTr || '').length > 75 ? '…' : ''}</span>
        <div class="action-row">
          <button class="mini-btn" onclick="openDrawer('${esc(l.id)}')">360° Detay</button>
          <button class="mini-btn" style="color:#fca5a5;" onclick="deleteLead('${esc(l.id)}')">Sil</button>
        </div>
      </td>
    </tr>`;
  }).join('');

  $$('.inline-status').forEach((sel) => {
    sel.addEventListener('change', (e) => {
      const id = e.target.getAttribute('data-status-id');
      const item = leads.find((x) => x.id === id);
      if (item) {
        item.status = e.target.value;
        saveLeads();
        showToast(`Durum güncellendi: ${item.status}`);
      }
    });
  });

  $$('#crmBody tr[data-id]').forEach((row) => {
    row.addEventListener('click', () => openDrawer(row.getAttribute('data-id')));
  });
}

function renderOsintTab() {
  const target = $('#dorkTargetInput').value.trim() || 'Hilton Bomonti';
  const city = $('#dorkCityInput').value.trim() || 'Istanbul';

  $('#osintMethodsGrid').innerHTML = OSINT_METHODS.map((m) => {
    const query = m.template.replaceAll('{target}', target).replaceAll('{city}', city);
    const launchUrl = m.engine === 'direct'
      ? query
      : `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    return `<div class="intel-card">
      <div>
        <span class="badge badge-gold" style="margin-bottom:6px;">${esc(m.layer)}</span>
        <h4>${esc(m.title)}</h4>
        <p>${esc(m.desc)}</p>
      </div>
      <div class="dork-code">${esc(query)}</div>
      <div class="action-row">
        <a class="btn btn-gold btn-sm" href="${esc(launchUrl)}" target="_blank" rel="noopener">Canlı Ara / Aç ↗</a>
        <button class="btn btn-ghost btn-sm" onclick='copyText(${JSON.stringify(query)}, "Sorgu kopyalandı")'>Sorguyu Kopyala</button>
      </div>
    </div>`;
  }).join('');
}

function renderGithubTab() {
  $('#agentsPipeline').innerHTML = AGENTS.map((a) => `
    <div class="agent-box">
      <strong>${esc(a.name)}</strong>
      <span>${esc(a.desc)}</span>
    </div>
  `).join('');

  $('#githubToolsGrid').innerHTML = GITHUB_TOOLS.map((g) => `
    <div class="intel-card">
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
          <span class="badge badge-blue">${esc(g.role)}</span>
          <span class="badge badge-muted">${esc(g.lang)}</span>
        </div>
        <h4>${esc(g.repo)}</h4>
        <p>${esc(g.desc)}</p>
      </div>
      <div class="action-row">
        <a class="btn btn-emerald btn-sm" href="${esc(g.url)}" target="_blank" rel="noopener">GitHub'da Aç ↗</a>
        <button class="btn btn-ghost btn-sm" onclick="copyText('git clone ${esc(g.url)}.git', 'git clone komutu kopyalandı')">git clone Kopyala</button>
      </div>
    </div>
  `).join('');

  $('#antigravityGrid').innerHTML = ANTIGRAVITY_FEATURES.map((f) => `
    <div class="intel-card">
      <div>
        <span class="badge badge-gold" style="margin-bottom:6px;">${esc(f.tag)}</span>
        <h4>${esc(f.name)}</h4>
        <p>${esc(f.desc)}</p>
      </div>
    </div>
  `).join('');
}

function renderVenuesTab() {
  const q = ($('#venueSearchInput').value || '').trim().toLowerCase();
  const list = ISTANBUL_VENUES.filter((v) => !q || `${v.cluster} ${v.name} ${v.capacity}`.toLowerCase().includes(q));
  $('#venuesGrid').innerHTML = list.map((v) => `
    <div class="intel-card">
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px; flex-wrap:wrap;">
          <span class="badge badge-gold">${esc(v.cluster)}</span>
          <span class="badge badge-emerald">${esc(v.verify)}</span>
        </div>
        <h4>${esc(v.name)}</h4>
        <p>${esc(v.capacity)}</p>
      </div>
      <div class="action-row">
        <button class="btn btn-gold btn-sm" onclick='launchVenueDork(${JSON.stringify(v.name)})'>Dork Motorunda Müşteri Ara →</button>
        <a class="btn btn-ghost btn-sm" href="${esc(v.url)}" target="_blank" rel="noopener">Resmi / ICVB Kaynağı ↗</a>
      </div>
    </div>
  `).join('');
}

window.launchVenueDork = (venueName) => {
  $('#dorkTargetInput').value = venueName.split(',')[0].replace(/\s*\(.*?\)\s*/g, '').trim();
  renderOsintTab();
  $$('.nav-tab').forEach((b) => b.classList.remove('active'));
  $$('.tab-panel').forEach((p) => p.classList.remove('active'));
  document.querySelector('.nav-tab[data-tab="osint"]').classList.add('active');
  $('#tab-osint').classList.add('active');
  showToast(`Dork motoru "${$('#dorkTargetInput').value}" için güncellendi`);
};

function renderAll() {
  renderKPIs();
  renderTable();
}

window.copyText = async (txt, msg = 'Kopyalandı') => {
  try {
    await navigator.clipboard.writeText(txt);
    showToast(msg);
  } catch (_) {
    showToast('Kopyalama için metni seçin.');
  }
};

window.deleteLead = (id) => {
  if (!confirm('Bu firma kaydını silmek istediğinize emin misiniz?')) return;
  leads = leads.filter((l) => l.id !== id);
  if (activeLeadId === id) closeDrawer();
  saveLeads();
  showToast('Kayıt silindi');
};

window.openDrawer = (id) => {
  const l = leads.find((x) => x.id === id);
  if (!l) return;
  activeLeadId = id;
  $('#drawerSegment').textContent = `${l.segment} · SKOR ${l.score}/100`;
  $('#drawerCompany').textContent = l.company;

  const waNum = cleanPhone(l.whatsapp);
  const waHref = waNum ? `https://wa.me/${waNum}?text=${encodeURIComponent(l.hookAr || l.hookTr || '')}` : '#';
  const mailHref = l.email ? `mailto:${encodeURIComponent(l.email)}?subject=${encodeURIComponent('Royal MICE Istanbul — ' + l.eventTitle)}&body=${encodeURIComponent(l.hookAr || l.hookTr || '')}` : '#';

  $('#drawerBody').innerHTML = `
    <div class="drawer-section">
      <h4>Firma &amp; Etkinlik Özeti</h4>
      <div class="kv">
        <span>Ülke / Dil</span><strong>${esc(l.country)} (${esc(l.language)})</strong>
        <span>Ölçek / Dikey</span><strong>${esc(l.companySize || '-')} · ${esc(l.vertical || '-')}</strong>
        <span>Etkinlik</span><strong>${esc(l.eventTitle)}</strong>
        <span>Tarih / Mekan</span><strong>${esc(l.venue)} (${esc(l.eventDate || '-')})</strong>
        <span>Tekrar Sıklığı</span><strong>${esc(l.frequency || '-')}</strong>
        <span>Nasıl &amp; Neden TR?</span><strong>${esc(l.whyTurkey || inferWhyTurkey(l))}</strong>
      </div>
    </div>

    <div class="drawer-section">
      <h4>Karar Verici &amp; Doğrudan İletişim</h4>
      <div class="kv">
        <span>İlgili Kişi</span><strong>${esc(l.contactName)}</strong>
        <span>Unvan</span><strong>${esc(l.contactTitle || '-')}</strong>
        <span>E-posta</span><strong class="mono">${esc(l.email || '-')} ${l.emailVerified ? '✓' : ''}</strong>
        <span>WhatsApp</span><strong class="mono">${esc(l.whatsapp || '-')} ${l.waBusiness ? '(WA Business)' : ''}</strong>
      </div>
      <div class="action-row" style="margin-top:10px;">
        ${waNum ? `<a class="btn btn-emerald btn-sm" href="${waHref}" target="_blank" rel="noopener">WhatsApp Mesajla Aç ↗</a>` : ''}
        ${l.email ? `<a class="btn btn-gold btn-sm" href="${mailHref}">E-posta Taslağı Aç ↗</a>` : ''}
      </div>
    </div>

    <div class="drawer-section">
      <h4>Teknik Prodüksiyon &amp; Satış Kancası</h4>
      <p style="margin:0 0 8px;"><strong>Tespit Edilen İhtiyaç:</strong> ${esc(l.productionNeed || '-')}</p>
      <p style="margin:0 0 8px;"><strong>Türkçe Strateji Notu:</strong> ${esc(l.hookTr || '-')}</p>
      <div class="rtl-box">${esc(l.hookAr || 'Mesaj taslağı yok')}</div>
      <div class="action-row" style="margin-top:8px;">
        <button class="btn btn-ghost btn-sm" onclick='copyText(${JSON.stringify(l.hookAr || l.hookTr || "")}, "Açılış mesajı kopyalandı")'>Mesajı Kopyala</button>
      </div>
    </div>

    <div class="drawer-section">
      <h4>OSINT Kanıt Zinciri</h4>
      <div class="source-chips">
        ${(l.sources || []).map((s) => `<a class="source-chip" href="${esc(s.url || '#')}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join('')}
      </div>
    </div>

    <div class="drawer-section">
      <h4>Ekip Takip Notları</h4>
      <textarea id="drawerNoteInput" rows="3" style="width:100%; background:var(--surface); border:1px solid var(--border); color:var(--text); border-radius:6px; padding:8px;">${esc(l.notes || '')}</textarea>
      <div class="action-row" style="margin-top:8px;">
        <button class="btn btn-gold btn-sm" id="btnSaveDrawerNote">Notu Kaydet</button>
      </div>
    </div>
  `;

  $('#btnSaveDrawerNote').addEventListener('click', () => {
    l.notes = $('#drawerNoteInput').value;
    saveLeads();
    showToast('Firma notu kaydedildi');
  });

  $('#detailDrawer').classList.add('open');
  $('#detailDrawer').setAttribute('aria-hidden', 'false');
  $('#drawerBackdrop').classList.add('open');
};

function closeDrawer() {
  $('#detailDrawer').classList.remove('open');
  $('#detailDrawer').setAttribute('aria-hidden', 'true');
  $('#drawerBackdrop').classList.remove('open');
  activeLeadId = null;
}

function exportCsv() {
  const headers = [
    'Skor', 'Firma Adı', 'Ülke', 'Dil', 'Segment', 'Dikey', 'Ölçek',
    'Etkinlik Adı', 'Tarih', 'Mekan', 'Nasıl & Neden Türkiye', 'Tekrar', 'İlgili Kişi', 'Unvan',
    'E-posta', 'WhatsApp', 'WA Business', 'OSINT Kaynakları', 'Prodüksiyon İhtiyacı',
    'Durum', 'Satış Kancası (TR)', 'Mesaj Taslağı (AR/EN)', 'Notlar'
  ];
  const csvEsc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = getFilteredLeads().map((l) => [
    l.score, l.company, l.country, l.language, l.segment, l.vertical, l.companySize,
    l.eventTitle, l.eventDate, l.venue, l.whyTurkey || inferWhyTurkey(l), l.frequency, l.contactName, l.contactTitle,
    l.email, l.whatsapp, l.waBusiness ? 'Evet' : 'Hayır',
    (l.sources || []).map((s) => `${s.label} (${s.url})`).join(' | '),
    l.productionNeed, l.status, l.hookTr, l.hookAr, l.notes
  ].map(csvEsc).join(','));

  const bom = '\uFEFF';
  const blob = new Blob([bom + headers.map(csvEsc).join(',') + '\r\n' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Royal_MICE_OSINT_Leads_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  showToast('Excel uyumlu CSV indirildi');
}

function exportJson() {
  const blob = new Blob([JSON.stringify(leads, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `leads-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  showToast('JSON yedeği indirildi (data/leads.json ile senkron için hazır)');
}

function parseCsvLine(line) {
  const out = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
    else if (ch === '"') { inQ = !inQ; }
    else if (ch === ',' && !inQ) { out.push(cur); cur = ''; }
    else { cur += ch; }
  }
  out.push(cur);
  return out;
}

function handleImportFile(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    const text = String(e.target.result || '').replace(/^\uFEFF/, '');
    try {
      if (file.name.endsWith('.json')) {
        const parsed = JSON.parse(text);
        if (Array.isArray(parsed)) {
          leads = [...parsed, ...leads];
          saveLeads();
          showToast(`${parsed.length} firma JSON'dan eklendi`);
        }
      } else {
        const lines = text.split(/\r?\n/).filter((x) => x.trim());
        if (lines.length < 2) return;
        const headers = parseCsvLine(lines[0]).map((h) => h.trim().toLowerCase());
        const imported = lines.slice(1).map((ln, idx) => {
          const cols = parseCsvLine(ln);
          const get = (keys) => {
            const i = headers.findIndex((h) => keys.some((k) => h.includes(k)));
            return i >= 0 ? (cols[i] || '').trim() : '';
          };
          return {
            id: `imp-${Date.now()}-${idx}`,
            isTemplate: false,
            score: Number(get(['skor', 'score'])) || 75,
            company: get(['firma', 'company']) || 'İsimsiz Firma',
            country: get(['ülke', 'country']) || '-',
            language: get(['dil', 'language']) || 'Arapça / İngilizce',
            segment: get(['segment']) || 'P0-ARAP',
            vertical: get(['dikey', 'sektör', 'vertical']) || '-',
            companySize: get(['ölçek', 'size']) || '-',
            eventTitle: get(['etkinlik', 'event']) || '-',
            eventDate: get(['tarih', 'date']) || '-',
            venue: get(['mekan', 'venue']) || '-',
            frequency: get(['tekrar', 'freq']) || '1-2x/yıl',
            contactName: get(['kişi', 'contact']) || '-',
            contactTitle: get(['unvan', 'title']) || '-',
            email: get(['e-posta', 'email', 'mail']) || '',
            emailVerified: true,
            whatsapp: get(['whatsapp', 'telefon', 'phone']) || '',
            waBusiness: true,
            sources: [{ label: 'CSV İçe Aktarım', url: '#' }],
            productionNeed: get(['prodüksiyon', 'ihtiyaç', 'need']) || '-',
            hookTr: get(['kanca', 'hook']) || '',
            hookAr: get(['mesaj', 'hookar']) || '',
            status: get(['durum', 'status']) || 'Yeni Keşif',
            notes: get(['not', 'notes']) || ''
          };
        });
        leads = [...imported, ...leads];
        saveLeads();
        showToast(`${imported.length} firma CSV'den eklendi`);
      }
    } catch (err) {
      showToast('İçe aktarma hatası: dosya formatını kontrol edin');
    }
  };
  reader.readAsText(file, 'utf-8');
}

// Event Bindings
$$('.nav-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    $$('.nav-tab').forEach((b) => b.classList.remove('active'));
    $$('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    $(`#tab-${btn.dataset.tab}`).classList.add('active');
  });
});

['#searchInput', '#filterSegment', '#filterStatus', '#filterWaOnly', '#filterForeign5Y'].forEach((id) => {
  $(id).addEventListener('input', renderTable);
  $(id).addEventListener('change', renderTable);
});

$('#filterMinScore').addEventListener('input', (e) => {
  $('#minScoreVal').textContent = e.target.value;
  renderTable();
});

$$('.crm-grid th.sortable').forEach((th) => {
  th.addEventListener('click', () => {
    const key = th.dataset.sort;
    if (sortState.key === key) {
      sortState.dir = sortState.dir === 'asc' ? 'desc' : 'asc';
    } else {
      sortState = { key, dir: key === 'score' ? 'desc' : 'asc' };
    }
    renderTable();
  });
});

$('#btnCloseDrawer').addEventListener('click', closeDrawer);
$('#drawerBackdrop').addEventListener('click', closeDrawer);
$('#btnExportCsv').addEventListener('click', exportCsv);
$('#btnExportJson').addEventListener('click', exportJson);

$('#fileImport').addEventListener('change', (e) => {
  if (e.target.files[0]) handleImportFile(e.target.files[0]);
  e.target.value = '';
});

$('#btnClearTemplates').addEventListener('click', () => {
  leads = leads.filter((l) => !l.isTemplate);
  saveLeads();
  showToast('Örnek şablon satırları temizlendi');
});

$('#btnResetDemo').addEventListener('click', () => {
  leads = structuredClone(FALLBACK_LEADS);
  saveLeads();
  showToast('Örnek şablonlar geri yüklendi');
});

// Modal
const openModal = () => {
  $('#leadModal').classList.add('open');
  $('#leadModal').setAttribute('aria-hidden', 'false');
};
const closeModal = () => {
  $('#leadModal').classList.remove('open');
  $('#leadModal').setAttribute('aria-hidden', 'true');
};
$('#btnAddLead').addEventListener('click', openModal);
$('#btnCloseModal').addEventListener('click', closeModal);
$('#btnCancelModal').addEventListener('click', closeModal);

$('#leadForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const newLead = {
    id: `lead-${Date.now()}`,
    isTemplate: false,
    score: Number(fd.get('score')) || 80,
    company: fd.get('company'),
    country: fd.get('country'),
    language: fd.get('language'),
    segment: fd.get('segment'),
    vertical: fd.get('vertical'),
    companySize: fd.get('companySize'),
    eventTitle: fd.get('eventTitle'),
    eventDate: 'Yeni Kayıt',
    venue: fd.get('venue'),
    whyTurkey: fd.get('whyTurkey') || '',
    frequency: fd.get('frequency'),
    contactName: fd.get('contactName'),
    contactTitle: fd.get('contactTitle'),
    email: fd.get('email'),
    emailVerified: Boolean(fd.get('email')),
    whatsapp: fd.get('whatsapp'),
    waBusiness: Boolean(fd.get('whatsapp')),
    sources: fd.get('sourceLabel') ? [{ label: fd.get('sourceLabel'), url: fd.get('sourceUrl') || '#' }] : [],
    productionNeed: fd.get('productionNeed'),
    hookTr: fd.get('hookTr'),
    hookAr: fd.get('hookTr'),
    status: 'Yeni Keşif',
    notes: ''
  };
  leads.unshift(newLead);
  saveLeads();
  e.target.reset();
  closeModal();
  showToast('Yeni firma CRM tablosuna eklendi');
});

$('#dorkTargetInput').addEventListener('input', renderOsintTab);
$('#dorkCityInput').addEventListener('input', renderOsintTab);
$('#venueSearchInput').addEventListener('input', renderVenuesTab);

renderOsintTab();
renderVenuesTab();
renderGithubTab();
initLeads();
