import React, { useEffect, useState } from "react";
import ArchivePanel from "../components/ArchivePanel";
import { defaultArchiveArticles } from "../data/ykosDataService";

function toArchiveItem(item, index, isLocal = false) {
  return {
    id: item.id || `local-${index}`,
    title: item.title || item.baslik || "Başlıksız kayıt",
    type: item.category || item.kategori || item.type || "Araştırma kaydı",
    date: item.date || item.tarih || item.createdAt || "",
    description: item.summary || item.ozet || item.description || item.desc || "",
    file: item.fileUrl || item.dosyaUrl || "",
  };
}

export default function TuditamArchive({ onClose = () => { window.location.assign("/"); } }) {
  const [localRecords, setLocalRecords] = useState([]);

  useEffect(() => {
    try {
      const records = JSON.parse(window.localStorage.getItem("ykos_admin_records") || "[]");
      setLocalRecords(records.filter((record) =>
        record.status === "published" ||
        record.status === "approved" ||
        record.durum === "onaylandi"
      ));
    } catch (error) {
      console.error("Arşiv kayıtları okunamadı:", error);
    }
  }, []);

  const archive = [
    ...defaultArchiveArticles.map((item, index) => toArchiveItem(item, index)),
    ...localRecords.map((item, index) => toArchiveItem(item, index, true)),
  ];

  const section = new URLSearchParams(window.location.search).get("dosya");
  if (section==="gorus" || section==="tas") return <Gorus tas={section==="tas"}/>;
  if (new URLSearchParams(window.location.search).get("dosya") === "luviler") return <LuviDosyasi />;
  return (
    <main style={{ minHeight: "100vh", padding: "16px", color: "#fff", background: "#030712" }}>
      <div style={{ maxWidth: "1180px", margin: "0 auto" }}>
        <button
          type="button"
          onClick={onClose}
          style={{ background: "#111827", color: "#ffd700", border: "1px solid #ffd700", padding: "9px 14px", borderRadius: "7px", fontWeight: "800", cursor: "pointer", marginBottom: "12px" }}
        >
          ← Ana sayfaya dön
        </button>
        <a style={{display:"block",padding:16,color:"#fff",background:"#12565d"}} href="/arsiv?dosya=gorus">Görüş ve Düşünceler →</a>
        <a href="/arsiv?dosya=luviler" style={{display:"block",padding:"16px",background:"#162337",color:"#ffdf89",marginBottom:16}}>Tartışma dosyası · Luviler gerçekten kimdi? →</a>
        <ArchivePanel archive={archive} onClose={onClose} />
      </div>
    </main>
  );
}

function LuviDosyasi() {
  return <main style={{background:"#faf7ef",color:"#182c37",minHeight:"100vh",padding:"30px 5%",overflow:"auto"}}>
  <article style={{maxWidth:760,margin:"auto",font:"19px/1.65 Georgia, serif",overflowWrap:"anywhere"}}>
  <a style={{color:"#855018"}} href="/arsiv">← TÜDİTAM Araştırma Arşivi</a> · <a style={{color:"#855018"}} href="/arsiv?dosya=gorus">Görüş ve Düşünceler</a>
  <p style={{font:"bold 14px system-ui",letterSpacing:1,color:"#825029"}}>YKOS · TARTIŞMA DOSYASI · 13 ARALIK 2026</p>
  <h1 style={{fontSize:"clamp(34px,6vw,58px)",lineHeight:1.1}}>Luviler gerçekten kimdi?</h1>
  <h2>Anadolu tarihinin tartışmalı dil ve kültür katmanları</h2>
  <p>Osmaniye’deki Karatepe-Aslantaş’ta bir hükümdarın yaptırdığı işleri iki dilde okuyabiliyoruz. Peki bu metinler bize hükümdarın yönetimi altındaki insanların evlerinde hangi dili konuştuklarını da söyleyebilir mi?</p>
  <p><strong>Luvice yazılı belgeler, bu dili yazıya geçiren insanların dünyasına bir pencere açıyor. O dünyada kimlerin kendini nasıl tanımladığı ise ayrı bir araştırma sorusu.</strong></p>
  <h2>Üç görüş, üç ayrı soru</h2>
  <p>Bu tartışmaya konu olan metinde Semih Güneri’ye atfedilen görüş, Anadolu sanatında Hatti ve Hurri mirasının ağırlığını vurguluyor. Haluk Berkmen’e atfedilen görüş, Luvi kimliğinin öne çıkarılmasında siyasi amaçlar bulunduğunu ileri sürüyor. Hasan Peker’e atfedilen eleştiri ise Beyköy 2 yazıtının güvenilirliğine odaklanıyor.</p>
  <p><em>Bu özetler tartışmaya sunulan metne dayanıyor. Özgün yayın ve sunumlarla henüz karşılaştırılmadı. Siyasi amaç iddiası ayrıca kanıt gerektiriyor.</em></p>
  <h2>Yazıtlar ne anlatıyor?</h2>
  <p>Luvice araştırmaları en azından Emil Forrer’in 1919’da Boğazköy arşivleri üzerine yayımladığı çalışmaya kadar uzanıyor. Hititçe çivi yazılı metinlerdeki <em>luwili</em> ifadesi, bir bölümün Luvice söylendiğini belirtebiliyor. Bu kayıt, dönemin yazıcılarının dil ayrımı yaptıklarını gösteriyor.</p>
  <p>Luviceyi birkaç mühür işaretiyle sınırlayan iddiayı sınamak için üç belge grubuna bakalım.</p>
  <ul>
  <li><strong>Boğazköy, Çorum · MÖ 2. binyıl.</strong> Çivi yazılı tabletlerde Luvice ritüel bölümleri bulunuyor.</li>
  <li><strong>Yalburt, Konya ve Südburg, Boğazköy · MÖ 13. yüzyıl.</strong> Anadolu hiyeroglifleriyle yazılmış bu uzun metinlerde kralların seferleri ve faaliyetleri anlatılıyor. Bazı bölümlerin okunuşu tartışmalı.</li>
  <li><strong>Karkamış, İvriz, Karatepe-Aslantaş ve Çineköy · MÖ 1. binyılın ilk yarısı.</strong> Bu merkezlerde hükümdarlara ilişkin kayıtlar bulunuyor. Karatepe-Aslantaş ve Çineköy’de Fenikece ile hiyeroglif Luvice anlatımlar karşılaştırılabiliyor.</li>
  </ul>
  <p>Karatepe’de Azatiwada’nın kendi ağzından aktarılan anlatıda kent kurma ve bölgeye güvenlik getirme temaları öne çıkıyor. İki metindeki kişi adlarını, unvanları ve eylemleri yan yana koyarak bir okuma önerisini sınayabiliriz. İki anlatımın her sözcükte bire bir örtüşmesini bekleyemeyiz.</p>
  <h2>Dil, kültür ve siyasi sınırlar</h2>
  <p>Luvice ile Hititçe, karşılaştırmalı dilbilimde Hint-Avrupa ailesinin Anadolu kolunda yer alır. Bu sınıflandırma düzenli ses denkliklerine, ortak söz varlığına ve çekim biçimlerine dayanır. Buradan Anadolu halklarının Pers ya da Ermeni kökenli olduğu sonucu çıkmaz. Luvice yazıtların dağılımı da tek başına birleşik bir Luvi krallığının sınırlarını vermez.</p>
  <p>Alacahöyük kral mezarlarındaki güneş kursları dönemin metal işçiliğini ve ölü gömme geleneklerini araştırmak için değerli buluntulardır. Ustaların konuştuğu dili belirlemek için başka kanıtlara ihtiyaç duyarız.</p>
  <p>Hatticede ön ekler, Hurricede son ekler belirgindir. Hurrice ile Urartuca arasındaki akrabalık bilinir. Hatticenin başka bir dille akrabalığı kesinleşmemiştir. Bu dillerde eklerin üstlendiği görevlerle Türk dilindeki kullanımlar arasında hangi benzerlikler ve farklılıklar var?</p>
  <h3>Anadolu ağızları bize ne söyleyebilir?</h3>
  <p>Türk dilinin Anadolu’daki tarihini araştırırken eski metinlerin yanı sıra bugün Anadolu ağızlarında yaşayan sözleri de inceleyelim. Örneğin bir köyde derlenmiş bir sözcüğün hangi anlamda, nerede ve ne zaman kayda geçtiğini belirleyelim. Ardından Eski Anadolu Türkçesi metinlerinde ve Türk dilinin 30 lehçesinde aynı kökün izini sürelim.</p>
  <p>Eski bir Anadolu yazıtında benzer bir biçimle karşılaşırsak ses ve anlam ilişkisi başka örneklerde de düzenli olarak tekrarlanıyor mu? Ekler aynı görevi mi üstleniyor? Ortak köken, tarihî temas ve rastlantı olasılıklarını bu verilerle ayrı ayrı değerlendirebiliriz. Göç yolları içinse dil bulgularını tarihî ve arkeolojik kayıtlarla birlikte incelemek gerekir.</p>
  <h2>Beyköy 2 neden ayrı tutulmalı?</h2>
  <p>Beyköy 2 adıyla yayımlanan metnin dayandığı özgün taşlar incelemeye açık olmadığı ve kopyanın güvenilirliği hakkında ciddi sahtecilik itirazları bulunduğu için bu metni ana karşılaştırmanın dışında tutmayı öneriyoruz. Karatepe ve Çineköy buluntuları kendi arkeolojik bağlamlarında değerlendirilmelidir.</p>
  <h2>Anadolu Dil Katmanları × Türk Dilinin 30 Lehçesi</h2>
  <p>YKOS’ta Türk dilini tek ana başlık altında ele alıyoruz. Her lehçedeki biçimi, anlamı ve tarihî tanıklığı ayrı kaydediyoruz. Böylece bir kökün yalnızca bir lehçede korunmuş olabileceğini de araştırabiliyoruz.</p>
  <p><strong>Planlanan çalışma</strong> Hattice, Hurrice, Hititçe, Luvice ve Urartuca katmanlarının her birinden 100 belgeli örnek seçmeyi hedefliyor. Toplam 500 örneğin aynı 30 lehçede taranması 15.000 karşılaştırma eder. Bu sayı çalışma hedefidir. Henüz bir eşleşme sonucu açıklamıyoruz.</p>
  <p><strong>Belge kaydında</strong> yazıt numarası, satır, özgün işaret, akademik çevriyazı, bağlamdaki anlam, tarih, coğrafya ve kaynak yer alacak.</p>
  <p><strong>YKOS yorumunda</strong> kök ve ek ayrımı, hece çözümlemesi, aday karşılıklar ve düzenli ses denklikleri incelenecek. Her aday için erişilebilen en eski belgeli anlam, tarih ve yer belirtilecek. Ödünçleme, tesadüfi benzerlik ve alternatif okumalar da sınanacak. İlk yazılı kayıt, sözcüğün doğduğu yeri tek başına göstermez.</p>
  <h2>Tartışmayı Karatepe’den açalım</h2>
  <p><strong>Azatiwada’nın iki dilde anlattığı kent kurma eylemini hangi sözcükler karşılıyor? Bu karşılaştırma, Luvice metindeki fiilin kökü ve ekleri hakkında ne kadar bilgi veriyor?</strong></p>
  <p>Araştırmacıları, önerdikleri okumayı yazıtın ilgili bölümü, çevriyazısı ve kaynak sayfasıyla birlikte tartışmaya davet ediyoruz. Türk dilinde bir karşılık öneriliyorsa hangi lehçede, hangi anlamda ve hangi tarihli belgede geçtiğini de belirtelim.</p>
  <h3>Başvuru kaynakları</h3>
  <ul style={{fontSize:16}}>
  <li>Emil Forrer, “Die acht Sprachen der Boghazköi-Inschriften”, 1919.</li>
  <li>J. David Hawkins, <em>The Hieroglyphic Inscription of the Sacred Pool Complex at Hattusa (SÜDBURG)</em>, 1995.</li>
  <li>J. David Hawkins, <em>Corpus of Hieroglyphic Luwian Inscriptions</em>, Cilt I, 2000, KARATEPE 1.</li>
  <li>H. Çambel, <em>Corpus of Hieroglyphic Luwian Inscriptions</em>, Cilt II, Karatepe-Aslantaş, 1999.</li>
  <li>H. Craig Melchert (ed.), <em>The Luwians</em>, 2003.</li>
  </ul>
  <p><strong>Önce veri, sonra karşılaştırma, sonra analiz, sonuç en son.</strong></p>
  <p>Damga ne diyorsa o. Yazıt ne anlatıyorsa o.</p>
  </article></main>;
}

function Gorus({tas}) {
  return <main className="tdg">
    <style>{`
    .tdg{height:100dvh;overflow:auto;background:#faf6ec;color:#183439;font:19px/1.65 Georgia,serif}
    .tdg article{max-width:740px;margin:auto;padding:32px 6% 80px}
    .tdg h1{font:700 clamp(34px,6vw,56px)/1.1 Georgia;margin:28px 0 12px;color:#16383b}
    .tdg h2{font:700 25px/1.25 Georgia;color:#814123;margin:28px 0 12px}
    .tdg p{margin:18px 0}.tdg a{color:#07595c;text-decoration:underline;text-underline-offset:4px}
    .tdg nav{display:flex;flex-wrap:wrap;gap:15px;font:600 15px system-ui}
    .tdg .row{display:block;padding:18px 0;border-top:1px solid #c4b497;font-weight:bold}
    .tdg blockquote{border-left:3px solid #99512b;margin:30px 0;padding-left:20px;font-size:23px}
    `}</style>
    <article><nav><a href="/">TÜDİTAM</a><a href="/arsiv">Araştırma Arşivi</a>{tas && <a href="/arsiv?dosya=gorus">Görüş ve Düşünceler</a>}</nav>
    {tas ? <>
    <h1>Türkçenin Sıfır Noktası</h1><h2>Kumsaldaki Taşın Doğduğu Dağ</h2>
    <p>Yaşar Kaba · Gazeteci-Yazar · 13 Aralık 2026</p>
    <p>Bir dağ başında kayalardan kopan, yağmur sularıyla dere yatağına taşınan bir taş düşünün. Azgın sular onu kumlara sürte sürte sürüklemiş. Üstünden sel sularına kapılmış kütükler, kurnaz balıklar, yılanlar ve zaman geçip gitmiş.</p>
    <p>Vardığı son kumsalda bütün tortularını bırakmış, gezintiye çıkan bir çiftin ilgisini çekecek kadar pürüzsüz bir cevher olmuş.</p>
    <p>Yıllar önce “Gazeteci-Yazar” başlıklı makalemde bir gazetecinin yetişmesini, gelişmesini ve olgunlaşmasını anlatmak için bu benzetmeye başvurmuştum. Bugün aynı taşı elime alıp Türkçenin yolculuğunu düşünüyorum.</p>
    <p>“Yaz” diyoruz. Bir ekle “yazı”, bir başkasıyla “yazıcı” oluyor. “Yazıcılarımızdan” dediğimizde çoğulu, kime ait olduğunu ve ayrılma hâlini aynı sözcükte anlatıyoruz. Türkçenin algoritmik yapısından söz ederken aklımda, bir çocuğun konuşurken kendiliğinden uyguladığı bu düzen de var.</p>
    <p>Bu düzen hangi değişimlerden geçerek bugüne ulaştı? Bir dilin yapısına bakıp ona yaş biçemeyiz. Ama bugünkü biçimlerden geriye doğru giderek değişimin izlerini arayabiliriz.</p>
    <p>Orhun Yazıtları’nda devlet yönetimini, ihaneti, bağımsızlığı, geçmişi ve geleceği anlatan bir Türkçeyle karşılaşıyoruz. Peki bu dil Orhun’a gelinceye kadar hangi yollardan geçti? Anadolu bu yolculuğun neresindeydi?</p>
    <p>Anadolu’da bir köyde hâlâ söylenen bir sözün peşine düşelim. Eski metinlerde hangi anlamda kullanılmış? Türk dilinin 30 lehçesinde hangi biçimleri yaşamış? Tarihi ve yeri bilinen en eski kayıt bizi nereye götürüyor?</p>
    <p>Yaşar Kaba Okuma Sistemi’nde (YKOS) “Türkçenin sıfır noktası” derken sorduğum soru budur. Kumsaldan geriye yürümek, dereleri, vadileri ve nihayetinde taşın koptuğu kayayı araştırmak istiyorum.</p>
    <blockquote>Bir taşın bulunduğu kumsal, onun doğduğu dağ olmayabilir. Bir dilin yazıya geçirildiği coğrafya da onun doğduğu coğrafya olmayabilir.</blockquote>
    <a href="/open-data?katki=elestiri">Görüş ve eleştiri taslağı hazırla</a>
    </> : <>
    <h1>Görüş ve Düşünceler</h1>
    <blockquote>Bilim, soruların özgürce sorulduğu yerde gelişir.</blockquote>
    <p>TÜDİTAM olarak dil, tarih, arkeoloji, kültür ve uygarlık alanlarında çalışan akademisyenlere, yazarlara, araştırmacılara ve bu konulara ilgi duyan herkese sayfalarımızı açıyoruz.</p>
    <p>Görüşlerimize katılanlar kadar karşı çıkanların da düşüncelerini önemsiyoruz. Eleştirilere, alternatif tezlere ve bilimsel tartışmalara yer veriyoruz.</p>
    <h2>Tüm makaleler</h2>
    <a className="row" href="/arsiv?dosya=tas">Türkçenin Sıfır Noktası — Kumsaldaki Taşın Doğduğu Dağ<br/><small>Yaşar Kaba · Gazeteci-Yazar</small></a>
    <a className="row" href="/arsiv?dosya=luviler">Luviler Gerçekten Kimdi?<br/><small>TÜDİTAM · Tartışma dosyası</small></a>
    <h2>Yayın ilkelerimiz</h2>
    <p>Yayın ilkelerimize, hukuka ve kişilik haklarına uygun olarak tarafımıza ulaşan tüm makaleleri yayımlamayı amaçlıyoruz. Yayımlanan makalelerde ifade edilen görüşler yazarlarına aittir.</p>
    <h2>Açık Veri Girişi</h2>
    <p>Yazınızı hazırlayıp cihazınıza indirebilirsiniz. Taslaklar henüz TÜDİTAM’a iletilmiyor.</p>
    <nav><a href="/open-data?katki=makale">Makale taslağı hazırla</a><a href="/open-data?katki=elestiri">Görüş ve eleştiriler</a></nav>
    <blockquote>Bizimle aynı düşünmek zorunda değilsiniz. Yeter ki düşüncelerinizi bizimle paylaşın.</blockquote>
    </>}
    </article></main>;
}
