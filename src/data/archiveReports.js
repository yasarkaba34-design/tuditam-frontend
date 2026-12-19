export const ykos2025_2026ArchiveReport = {
  id: "YKOS-ARSIV-2025-2026-001",
  title: "YKOS–TÜDİTAM 2025–2026 Geriye Dönük Tarama Raporu",
  desc: "İki yıllık kitap, yazılım, atlas, veri, görsel arşiv ve kaynak çalışmalarının ana envanteri.",
  summary: "19 Aralık 2026 tarihli ilk ana tarama; YKOS ve TÜDİTAM'ın iki yıllık üretim hacmini, tamamlanan işleri, geliştirme aşamasındaki modülleri ve sürüm düzenleme ihtiyaçlarını birlikte kayda alır.",
  description: "İki yıllık kitap, yazılım, atlas, veri, görsel arşiv ve kaynak çalışmalarının ana envanteri.",
  category: "YKOS Kurumsal Arşiv",
  type: "Arşiv raporu",
  tag: "ARŞİV RAPORU",
  icon: "🗄️",
  isNew: true,
  date: "19.12.2026",
  source: "YKOS Kurumsal Arşivi · 19 Aralık 2026",
  content: `YKOS–TÜDİTAM 2025–2026 GERİYE DÖNÜK TARAMA RAPORU

Rapor tarihi: 19 Aralık 2026
Kapsam: 2025–2026 çalışma kayıtları, Library dosyaları, seçili ana belgeler ve güncel yazılım denetimi.

YÖNETİCİ ÖZETİ

2025–2026 dönemi, YKOS ve TÜDİTAM için yalnızca araştırma notlarının toplandığı bir dönem değildir. Bu süreçte çok ciltli bir kitap külliyatı, kök-hece ve damga araştırma yöntemi, antik dil testleri, atlaslar, sergi panoları, açık veri şemaları, web platformları ve özgün yazılım modülleri oluşturulmuştur.

Library'nin iki yıllık taramasında 4.327 dosya saptanmıştır. Bunların 3.689'u görsel, 217'si Word, 153'ü PDF ve 57'si yazılım veya arşiv ZIP paketidir. Dosyaların 123'ü 2025, 4.204'ü 2026 tarihlidir. En az 197 sürüm veya tekrar grubu bulunmaktadır.

ANA ÇALIŞMA HATLARI

1. Kitap ve yayın
Türkçenin Sessiz Çığlığı çatı serisi ile Türkçenin Sıfır Noktası ciltleri hazırlanmış; yöntem, damga, kök-hece, arkeoloji, devlet ve örgütlenme başlıkları kitap omurgasına dönüştürülmüştür. Kapak, ISBN, içindekiler ve baskı sürümlerinin tek ana bibliyografyada yeniden eşleştirilmesi gerekmektedir.

2. YKOS yöntemi
Ham veri, kaynak yorumu, YKOS testi, bağımsız doğrulama ve yayın sonucu birbirinden ayrılmıştır. Kaynak, kronoloji, coğrafya, morfoloji ve ilk belgeli tanıklık alanları temel ölçüt olmuştur. Benzerlik tek başına köken veya aktarım kanıtı sayılmamaktadır. Olumsuz sonuçlar da araştırma kaydı olarak korunmaktadır.

3. Antik dil çalışmaları
Hattice, Hurrice, Urartuca, Luvice, Palaca, Milyasça, Likçe, Frigce, Karya dili ve Lidce başta olmak üzere Anadolu dil katmanları için veri ve değerlendirme panoları oluşturulmuştur. Hattice iç taraması 100/100'e ulaşmış; ancak yedi dilli çapraz test tamamlanmamıştır. ADK-01 Milyasça pilotu ve ADK-60 veri seti kaynak düzeyinde kapanmayı beklemektedir.

4. Türk dilleri ve lehçeleri
30'dan fazla Türk dili ve lehçesini kapsayan karşılaştırma altyapısı, kök-hece matrisi, fonetik dönüşüm haritası ve morfoloji ağı geliştirilmiştir. Her eşleşmeye mümkün olan en eski belgeli anlam ve tarihî-coğrafi tanıklığın eklenmesi temel kuraldır.

5. Yazılım ve platformlar
ykos.com.tr, ykos.org, ykos.net, tuditam.org ve tuditam.com.tr birbirini tamamlayan araştırma ve yayın ağı olarak yapılandırılmıştır. Dashboard, 3B matris, veri girişi, açık veri, atlas ve çok dilli arayüz bileşenleri geliştirilmiştir. Ana GitHub deposu, Library ZIP paketleri ve Vercel proje kopyaları arasında tek üretim sürümü belirlenmelidir.

6. Görsel tanıma
Görsel tanıma sistemi sıfırda değildir. YKOS Vision API v0.1.0 paketinde FastAPI sağlık, analiz ve doğrulama uçları; OpenCV görüntü işleme hattı; ResNet18 sınıflandırıcı iskeleti; eğitim betiği; insan doğrulama mekanizması; YKOSGorselCozumleyici arayüzü ve visionBridge bağlantısı hazırdır.

Ana eğitim manifestosu henüz boştur, eğitilmiş model bulunmamaktadır ve API canlı sisteme bağlanmamıştır. Doğru statü: Kodlanmış prototip ve kontrollü başlangıç seti hazır; model eğitimi, ana sisteme entegrasyon ve canlı dağıtım bekliyor.

7. Kazım Mirşan kaynak indeksi
Çekirdek kaynak havuzu 10 esere ulaşmıştır: Türk Takvimi, Proto-Türkçe Yazıtlar, Bolbollar, The Etruscans, Pra-Mısır Hiyeroglifleri, Sölgentaş Mağarası Resim ve Yazıları, Erken-Türklerin Skandinavya Yazıtları, Iraq Bitig, Sümer Yazıtları ve Sözlük Denemeleri.

Mirşan'ın okumaları kesin sınıf etiketi veya bağımsız gerçek olarak değil, kaynak yorumu katmanında saklanacaktır. Birincil müze, kazı, katalog ve epigrafik kaynaklarla karşılaştırılmadan model eğitiminde ground-truth olarak kullanılmayacaktır.

8. Fikrî mülkiyet
25 Haziran 2026 tarihinde YKOS Kök-Hece ve Damga Matrisi için 2026/010367 numaralı; 30 Kasım 2026 tarihinde YKOS Kökten Türev ve Anlam Ailesi Üretim Sistemi için 2026/022138 numaralı patent başvuruları yapılmıştır. Bunlar patent başvurusudur; tescil sonucu olarak sunulmayacaktır.

ÖNCELİKLİ YAPILACAKLAR

1. Her kitap için tek ana dosyanın ve doğru ISBN eşleşmesinin belirlenmesi.
2. Yazılım için tek ana GitHub deposu ve üretim Vercel projesinin kilitlenmesi.
3. Görsel tanıma API'sinin ana sisteme eklenmesi ve ilk doğrulanmış modelin eğitilmesi.
4. Antik dil çalışmalarının hedef, tamamlanan kayıt, eksik kayıt ve kaynak durumuyla tek tabloda gösterilmesi.
5. Kazım Mirşan kaynak indeksinin birincil katalog ve bağımsız akademik kaynaklarla genişletilmesi.
6. 2027 bilimsel yayın takviminin veri sürümü ve doğrulama ölçütleriyle oluşturulması.

SONUÇ

İki yıllık süreçte kişisel araştırma ve kitap düşüncesi; kitap külliyatı, veri yöntemi, atlaslar, patent başvuruları, web platformları, yazılım modülleri, görsel tanıma prototipi ve kaynak indekslerinden oluşan kurumsal bir bilgi sistemine dönüşmüştür.

Sıradaki temel ihtiyaç yeni başlıklar üretmekten önce mevcut birikimi ANA, ARŞİV, ESKİ, BASKI, WEB ve TEST statülerine göre düzenlemektir.

Önce veri. Sonra test. Sonuç neyse o.`,
};
