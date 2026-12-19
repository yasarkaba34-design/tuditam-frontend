import React, { useEffect, useState } from "react";
import ArchivePanel from "../components/ArchivePanel";
import { defaultArchiveArticles } from "../data/ykosDataService";

function toArchiveItem(item, index, isLocal = false) {
  const id = item.id || `local-${index}`;
  return {
    id,
    title: item.title || item.baslik || "Başlıksız kayıt",
    type: item.category || item.kategori || item.type || "Araştırma kaydı",
    date: item.date || item.tarih || item.createdAt || "",
    description: item.summary || item.ozet || item.description || item.desc || "",
    file: item.fileUrl || item.dosyaUrl || "",
    link: `/read/${encodeURIComponent(String(id))}`,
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
  if (section==="kumanlar") return <Gorus kuman />;
  if (section==="ana-anne") return <Gorus ana />;
  if (section==="ben-sen-o") return <Gorus zamir />;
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

function Gorus({tas,zamir,ana,kuman}) {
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
    <article><nav><a href="/">TÜDİTAM</a><a href="/arsiv">Araştırma Arşivi</a>{(tas || zamir || ana || kuman) && <a href="/arsiv?dosya=gorus">Görüş ve Düşünceler</a>}</nav>
    {kuman ? <><p><strong>TÜDİTAM · Türkçenin Sıfır Noktası</strong><br/>14 Aralık 2026 · YKOS araştırma dosyası</p>
<h1>Kumanların izinde 3800 yıllık bir tarih sorusu</h1>
<h2>MÖ XVIII. yüzyılda Dicle kıyısında bir Kuman Beyliği var mıydı?</h2>
<p>Bir adın izini sürerken ilk durak bazen iki tarih arasındaki boşluktur. Təvəkgül Nəbioğlu’nun “Kuman Bəyliyi m.ö XVIII əsr.” başlıklı yazısında böyle bir boşluk var. Başlık bizi yaklaşık 3800 yıl öncesine götürüyor. Dicle çevresi için metinde adı ve dönemi birlikte verilen Asur hükümdarlarından I. Tukulti-Ninurta ise yaklaşık beş yüzyıl sonra yaşamıştı.</p>
<p>Bu aralığı hangi belgeyle aşabiliriz? Önce adın geçtiği satırı, ardından o satırda bir ülkenin, bir halkın ya da bir hükümdarlığın mı anlatıldığını saptamak gerekiyor.</p>
<p style={{background:"#e7eee9",padding:16}}><b>✓ Metinde görüldü</b> işareti yalnızca Nəbioğlu’nun yazısındaki ifadeyi gösterir. <b>○ Açık</b> işareti, özgün belge veya bağımsız karşılaştırma gerektiren konuları belirtir. Başlıktaki süre araştırılan iddianın zaman derinliğidir.</p>
<h2>Asur kayıtlarında hangi ad aranıyor?</h2>
<p><b>✓ Metinde görüldü.</b> Nəbioğlu, I. Tukulti-Ninurta’ya atfettiği anlatıda “qutiləri, (u)qumanları” ifadesini aktarıyor. Bu, Azerbaycan Türkçesindeki aktarım. Parantezdeki u harfini koruyoruz. Sondaki -ları bölümünü çivi yazısındaki adın parçası sayamayız.</p>
<p><b>○ Açık.</b> Aktarılan bölümün yazıt numarası ile satırı belirtilmemiş. Adın özgün işaretlerini ve farklı okuma önerilerini görmeden bu ifadeyi “Kumanlar” biçiminde kesinleştiremiyoruz. Bir sefer anlatısında iki adın yan yana geçmesi de toplulukların aynı dili konuştuğunu göstermez.</p>
<p>Yazar ikinci bir örnekte, kısmen hasarlı bir yazıtın I. Tiglat-Pileser’e ihtiyatla atfedildiğini aktarıyor. Ardından hükümdarın Musru seferini anıyor. Hasarlı metnin kime ait olduğunu ve sefer anlatısında hangi adın geçtiğini ayrı ayrı araştırmak gerekir. Birindeki belirsizliği ötekiyle gidermiş sayamayız.</p>
<h2>Dicle, Kapadokya ve Göyçe</h2>
<ul><li><b>Dicle’nin doğusu.</b> Yazı, Doğu Habur ile Cudi Dağı arasına işaret ediyor. Emil Forrer’e atfedilen Kipşu ile Zaho yakınındaki Qefşe eşleştirmesi, eski yol güzergâhları ve komşu yer adlarıyla sınanabilir. Forrer’in ilgili yayın sayfası açık.</li>
<li><b>Kapadokya.</b> Komana bir yer adı olarak incelenmeli. Antik kaynaklarda Pontos’ta da Komana adlı bir merkez bulunduğundan önce hangi şehrin anlatıldığını belirlemeliyiz. Aynı adı taşıyan iki şehri tek kayıt saymak haritayı yanıltır.</li>
<li><b>Göyçe Gölü çevresi.</b> Metindeki <em>Kamaniu</em> biçimi için Urartu yazıtının numarası, buluntu yeri ve adın cümledeki görevi aranıyor. Yazıtın bulunduğu yerle anlattığı ülke farklı olabilir.</li></ul>
<h2>YKOS bağımsız okuması · Kök ve hece</h2>
<p>Önce yazıda karşılaştırılan adları bugünkü Latin harfli biçimleriyle heceliyoruz. Bu işlem özgün işaret dizisinin çözümü veya tarihî kök ayrımı sayılmaz.</p>
<table style={{width:"100%",textAlign:"left",fontSize:16,color:"#16383b"}}><thead><tr><th>Biçim</th><th>Hece</th><th>İnceleme sorusu</th></tr></thead><tbody>{[["Kuman","ku-man","Hangi dönemde topluluk adı?"],["Koman","ko-man","Aynı adın aktarımı mı?"],["Kaman","ka-man","Yerel eski yazımlar neler?"],["Koban","ko-ban","Hangi coğrafya anlatılıyor?"],["Kuban","ku-ban","Nehir adı ile boy adı ayrılıyor mu?"],["Kumanu","ku-ma-nu","Son ünlünün görevi ne?"],["Kumenu","ku-me-nu","Özgün işaretler nasıl okunuyor?"],["Komana","ko-ma-na","Hangi antik kent?"]].map(r=><tr key={r[0]}>{r.map((v,j)=><td key={j} style={{background:"#e7eee9",padding:6}}>{v}</td>)}</tr>)}</tbody></table>
<p><em>Ku-man</em> diye hecelemek KU ve MAN parçalarının ayrı anlamlar taşıdığını göstermez. Aynı biçimde <em>Kuban</em> ile <em>Kuman</em> arasındaki b ve m farkının düzenli bir ses ilişkisi olup olmadığını başka sözcük çiftlerinde de sınamak gerekir.</p>
<h2>Sarı saç, taş heykeller ve Orta Çağ Kumanları</h2>
<p>Nəbioğlu, Firudin Ağasıoğlu’nun <em>Doqquz Bitik</em> çalışmasına dayanarak Kuman adını sarı ve açık renk bildiren adlandırmalarla ilişkilendiriyor. Bir topluluğa komşularının verdiği ad ile o topluluğun kendisine verdiği ad farklı olabilir. “Sarışın” açıklamasını sınarken her adın hangi dilde, kimin için ve hangi tarihte kullanıldığını kaydetmeliyiz.</p>
<p>Yazıda bir elinde kap tutan, öteki eli kemerinde betimlenen taş heykeller de karşılaştırılıyor. Hakkâri’deki bir taş ile Avrasya bozkırındaki bir heykeli yan yana koyduğumuzda önce ellerin konumunu, kabın biçimini, buluntu bağlamını ve tarihlendirmeyi karşılaştırabiliriz. Heykelin dili ve onu yapan topluluğun kimliği için ayrıca belge gerekir.</p>
<p>Orta Çağ Kuman-Kıpçak Türkçesi için <em>Codex Cumanicus</em> gibi bir dil kaynağı var. Bu söz varlığını Türk dilinin 30 lehçesiyle karşılaştırmak mümkün. Antik Dicle topluluğuna aynı dili atfetmek içinse aradaki yüzyıllara ait bağımsız dil tanıklıkları gerekiyor. Bu sürümde 30 lehçelik tarama sonucu veya göç yönü açıklamıyoruz.</p>
<h2>Kaynakların durumu</h2>
<p><b>İncelenen metin</b> · Təvəkgül Nəbioğlu, “Kuman Bəyliyi m.ö XVIII əsr.”, iletilen Azerbaycan Türkçesi metin. İlk yayın yeri ve tarihi belirtilmemiştir. Buradaki yazı TÜDİTAM’ın bağımsız değerlendirmesidir.</p>
<p><b>Yazarın temel kaynağı</b> · Firudin Ağasıoğlu, <em>Doqquz Bitik</em>, III. Bitik. İlgili baskı ve sayfalar henüz karşılaştırılmadı. Metindeki genel ansiklopedi ve Vikipedi atıfları için madde bilgileri eksik.</p>
<p><b>○ Birincil metinleri bulmak için</b> · A. Kirk Grayson’ın Asur kraliyet yazıtları dizisindeki RIMA 1 ve RIMA 2 ciltleri ile <a href="https://oracc.museum.upenn.edu/">ORACC</a> metin arşivi tarama yollarıdır. MÖ XVIII. yüzyıl iddiası için ayrıca o döneme tarihlenen bağımsız bir kayıt aranıyor.</p>
<blockquote>MÖ XVIII. yüzyıla tarihlenen hangi belgede bu ad geçiyor? Metin bir ülke adı mı veriyor, yoksa bir hükümdar ve yönetimden de söz ediyor mu?</blockquote>
<p>Özgün işaret, belge numarası, satır, çeviri ve farklı okuma önerileri bu soruyu ilerletebilir. Kuman bağlantısını destekleyen ve ona itiraz eden tanıklıklara aynı ölçütlerle yer veriyoruz.</p>
<a href="/arsiv?dosya=gorus">Görüş ve Düşünceler’e dön</a></> : ana ? <><p><strong>TÜDİTAM · Türkçenin Sıfır Noktası</strong><br/>14 Aralık 2026 · Sürüm 4 · Karşılaştırma ve tartışma</p>
<h1>ANA – ANNE</h1><h2>Evde annemize nasıl sesleniyoruz?</h2>
<p>Bir çocuğun kapıdan girer girmez “Anne!” diye seslendiğini düşünün. Aynı çocuk okulda “Annem bugün çalışıyor” diyor. Birinde annesine sesleniyor, ötekinde onu bir başkasına anlatıyor. Sizin evinizde bu iki durumda da aynı sözcük mü kullanılırdı?</p>
<p>Türk dilinin farklı lehçelerinden anne adlarını bir araya getiren bir görsel, bu soruyu araştırmak için elimize 21 örnek verdi. Bir sütunda tek bir söz var, başka birinde üç. Bu çeşitliliğin ne kadarı bölgeye, ne kadarı kuşağa, ne kadarı kimin kime seslendiğine bağlı?</p>
<h2>Görseldeki 21 kayıt</h2>
<p><strong>✓ Görselden sayıldı.</strong> Kiril ve Latin yazımlarını aynı hücrede bir kez sayınca 21 kaydın 11’inde tam olarak <em>ana</em> biçimi yer alıyor. <em>Anay</em>, <em>ona</em> ve <em>anne</em> bu sayıya dahil edilmedi. Bu sayı yalnızca görselin içeriğini anlatıyor.</p>
<p><strong>○ Anlam denetimi açık.</strong> Her satırda yerel kullanım ve sözlük kaynağı araştırılacak. Ok işareti görseldeki iki yazımı birbirine bağlıyor. Tarihsel ses değişimi anlamına gelmiyor.</p>
<table style={{width:"100%",borderCollapse:"collapse",fontSize:16,textAlign:"left",color:"#17383b"}}><caption>Türk Dili · Görselden aktarılan ön veriler</caption><thead><tr><th scope="col">Lehçe</th><th scope="col">Görseldeki biçimler</th></tr></thead><tbody>{[["Türkiye","anne, ana"],["Gagavuz","ana"],["Azerbaycan","ana, cici"],["Kırım Tatar","ana, anniy"],["Türkmen","eje, ene"],["Özbek","ona, oyi"],["Uygur","ana, apa"],["Tatar","ana, äni"],["Başkurt","äsäy, inäy"],["Kumuk","abay, ana, anay"],["Karaçay-Balkar","ана → ana"],["Nogay","ана → ana"],["Kazak","ana, apa, şeşe"],["Karakalpak","ana, apa"],["Kırgız","эне, апа → ene, apa"],["Altay","эне → ene"],["Hakas","ине, iҷе → ine, ice"],["Şor","иче, эне → içe, ene"],["Tuva","ийе, ава → iye, ava"],["Saha","ийэ → iye"],["Çuvaş","анне → anne"]].map(([name,words],i)=><tr key={name} style={{background:i%2?"#e7eee9":"#fffaf0"}}><th scope="row" style={{padding:8}}>{name}</th><td style={{padding:8}}>{words}</td></tr>)}</tbody></table>
<p><small>Kaynak, TÜDİTAM’a iletilen karşılaştırma görselidir. Derleyeni ve ilk yayın tarihi doğrulanamadı. Başlıkları Türkçeleştirdik. Özellikle Kırım Tatar ve Hakas satırlarındaki yazımlar için daha net bir nüsha gerekiyor. Önceki 30 lehçelik çalışmanın kapsamı daha geniştir.</small></p>
<h2>Apa kime söyleniyor?</h2>
<p>Uygur, Kazak, Karakalpak ve Kırgız satırlarında <em>apa</em> var. Bir derleme sırasında yalnızca “Apa ne demek?” diye sorarsak aile içindeki ayrımları kaçırabiliriz. Bir çocuğun annesine, ablasına ve ailedeki yaşlı bir kadına hangi sözlerle seslendiğini ayrı ayrı sormak gerekir. Azerbaycan satırındaki <em>cici</em> için de yer ve cümle bilgisine ihtiyaç var.</p>
<p>Türkiye ve Çuvaş satırlarında Latin harfleriyle <em>anne</em> yazıyor. Aynı yazımdan yola çıkarak iki bölgede sözcüğün aynı tarihte ve aynı yolla geliştiğini söyleyemeyiz. Ses kayıtları, eski sözlükler ve tarihli metinler bu soruyu sınamamıza yardım edebilir.</p>
<h2>Orhun’da karşımıza çıkan başka bir söz</h2>
<p><strong>○ Metin denetimi açık · Kül Tigin, doğu yüzü 31. satır, MS 732, Moğolistan.</strong> “Umay teg ögüm katun” okumasındaki <em>ögüm</em>, “annem” anlamıyla araştırmaya ayrı bir biçim kazandırıyor. Ög sözcüğüne birinci tekil kişi iyelik eki geldiğinde, konuşan kişi annesiyle ilişkisini de anlatıyor. Böylece <a href="/arsiv?dosya=ben-sen-o">BEN – SEN – O</a> dosyasında sorduğumuz kişi bildirme sorusu burada yeniden karşımıza çıkıyor.</p>
<p>Bu yazıtın tarihi <em>ana</em> veya <em>anne</em> için ilk tanıklık olarak kullanılamaz. <em>Ög</em> ile <em>ana</em> hangi metinlerde aynı çağda geçiyor? Birinin kullanımı sürerken diğerinin hangi bölgelerde yaygınlaştığını izleyebilir miyiz?</p>
<h2>“Mama” deyince kim dönüp bakıyor?</h2>
<p>Bir çocuk “Mama!” diye seslendiğinde kim dönüp bakıyor? Annesi mi, büyükannesi mi, babası mı? Çocuk yemek de istiyor olabilir. Sözü kimin söylediğini, kime yönelttiğini ve evde hangi dilin konuşulduğunu öğrenmeden tek bir anlam seçmek güç.</p>
<p><strong>○ Bölgesel araştırma · 14 Aralık 2026.</strong> Okurdan gelen derlemede geçen yerleri aşağıda araştırma soruları olarak sunuyoruz. Henüz bu yerlerden kaynak kişisi, tarihi ve örnek cümlesi belirlenmiş bir saha kaydı yok. Bu derlemeyi ilk görseldeki 21 kayda ve sayımlara katmadık.</p>
<h2>Dört yöre grubunda altı yazım</h2>
<p><strong>○ Dört satır da doğrulamaya açık.</strong> Yeni derlemede 14 il adı geçiyor. Liste, hangi yerlerde araştırma yapılabileceğini gösteriyor. Bir satırdaki her anlamın o satırdaki bütün illerde kullanıldığı sonucunu çıkarmıyoruz.</p>
<div style={{overflowX:"auto"}}><table style={{borderCollapse:"collapse",width:"100%",color:"#17383b",textAlign:"left",fontSize:16}}><caption>MAMA · Okur derlemesi ve YKOS saha soruları</caption><thead><tr>{["Yöre grubu ve iller","Bildirilen biçimler","Anlam önerisi ve araştırma sorusu"].map(t=><th key={t} scope="col" style={{padding:8,background:"#153c42",color:"white"}}>{t}</th>)}</tr></thead><tbody>{[["Rumeli göçmen ağızları","Edirne, Kırklareli, Bursa, Eskişehir","mama, mamo","Anne veya büyükanne. Anneanne ve babaanne için aynı söz mü kullanılıyor?"],["İç ve Batı Anadolu","Afyonkarahisar, Konya, Kütahya, Sivas","mama, mamı","Nine, doğuma yardım eden ebe veya yaşlı kadına saygı hitabı. Ebe sözcüğü meslek mi, akrabalık mı bildiriyor?"],["Kuzey ve Doğu Anadolu","Kastamonu, Erzurum, Kars","mama, mami","Sütanne veya yaşlı kadın. Baba anlamı için konuşulan dil ayrıca kaydedilmeli."],["Güneydoğu Anadolu","Mardin, Şanlıurfa, Diyarbakır","mam, mamo, mamık","Mam ve mamo için amca, mamık için anne veya meme anlamı bildiriliyor. Her kullanım ayrı cümleyle sınanmalı."]].map(([g,y,f,m],i)=><tr key={g} style={{background:i%2?"#e7eee9":"#fffaf0"}}><th scope="row" style={{padding:8}}>{g}<br/>{y}</th><td style={{padding:8}}>{f}</td><td style={{padding:8}}>{m}</td></tr>)}</tbody></table></div>
<p><b>Mamı mı, mami mi?</b> Son ünlüyü kayıtta koruyoruz. Bir ses farkını yöre özelliği saymadan önce aynı konuşurun doğal bir cümlede kelimeyi nasıl söylediğini dinlemek gerekir. İlk derlemede geçen Tekirdağ, Artvin ve Ardahan da araştırma listesinde kalıyor.</p>
<h2>Hangi dilde, kime söyleniyor?</h2>
<p><b>Gürcüce.</b> Gürcücede მამა (mama) baba, დედა (deda) anne anlamındadır. Bir yerleşimde Türkçe konuşurken de aynı anlamın kullanılıp kullanılmadığı ayrı bir sorudur.</p>
<p><b>Lazca · ○ Açık.</b> Baba anlamında <em>mama</em> kullanıldığı iddiası için Lazca bir cümle, ağız bilgisi ve sözlük maddesi aranıyor. Gürcücedeki karşılığı Lazcaya aktarmıyoruz.</p>
<p><b>Kurmançça.</b> <em>Mam</em> baba kardeşini, <em>mamo</em> ona seslenişi ifade edebilir. İkisini ayrı yazım olarak kaydetmek iki farklı kök bulunduğu anlamına gelmez. Arapça etkisi ve Rumeli’deki olası aktarım yolları için tarihli karşılaştırmalar gerekiyor.</p>
<h2>İstanbul’da duyulan sözün izini sürmek</h2>
<p>Örneğin İstanbul’da bir çocuk büyükannesine “Mamo!” diye sesleniyorsa, aile büyüklerine şu soruyu sorabiliriz. “Siz çocukken bu sözü kime söylerdiniz?” İki kuşağın yanıtları farklıysa her ikisini de kaydederiz. Bu örnek, görüşme yöntemini anlatmak için kurulmuştur.</p>
<p><strong>Saha kaydı</strong> · Duyulduğu il ve mahalle · Ailenin geldiği yer · Sözcüğün öğrenildiği yer · Evde konuşulan dil · Kuşak ve yaklaşık yıl · Özgün cümle · Hitap edilen kişi ve akrabalık bağı.</p>
<h2>Aynı ses, farklı aile ilişkileri</h2>
<p>Güney Keçuvasında <em>mama</em> ile Gürcücede <em>mama</em> yan yana geldiğinde ses benzerliği hemen duyulur. Birinde anne, diğerinde baba anlamı öne çıkar. Bu yüzden YKOS’ta ses benzerliğiyle anlam eşleşmesini ayrı kaydediyoruz. Anadolu’da birden fazla anlam bulunması da tek başına hangisinin önce kullanıldığını göstermez.</p>
<p><strong>○ Kaynak denetimi açık.</strong> Derlemeyle iletilen <a href="https://sardunyalar.com/2019/09/11/dil-acma-dil-ogrenme/">Dil Açma, Dil Öğrenme</a> yazısı ve <a href="https://www.nisanyansozluk.com/kelime/mama">Nişanyan Sözlük’teki mama bağlantısı</a> araştırma ipuçlarıdır. Bu sürümde içerikleri doğrulanamadı. <a href="https://sozluk.gov.tr/">TDK Derleme Sözlüğü</a> için madde, anlam numarası ve derleme yeri aranıyor. Orta Türkçe dönemine ilişkin öneri için tarihli bir metinde sözcüğün geçtiği satırı ve bağlamını görmek gerekiyor.</p>
<blockquote>“Mama” sözünü hatırlıyorsanız duyduğunuz cümleyi hiç değiştirmeden yazın. Kim söyledi, kime söyledi, hangi dilde, nerede ve yaklaşık hangi yıl? O kişiden başkasına söz ederken de aynı kelime kullanılır mıydı?</blockquote>
<h2>Amerika’nın yerli dillerinde “annem” nasıl söylenir?</h2>
<p>Türkçede “annem” derken sözcüğün sonuna bir <b>m</b> getiriyoruz. Büyük Göller çevresinde konuşulan Ojibwede aynı sorunun yanıtını ararken sözcüğün başına bakmak gerekiyor. İki toplumun aile bağını nasıl anlattığını karşılaştırmak için önce “anne” anlamını taşıyan bölümle “benim” anlamını taşıyan bölümü ayıralım.</p>
<p><strong>○ Karşılaştırma önerileri.</strong> Bundan sonraki tablolar görselin kapsamını genişleten YKOS çalışma tablolarıdır. Verilen örnekler dilbilgisel karşılaştırma içindir. Kaynak maddeleri, yöresel biçimler ve en eski yazılı örnekler tek tek doğrulanmayı bekliyor.</p>
<div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",textAlign:"left",fontSize:16,color:"#17383b"}}><thead><tr><th scope="col" style={{background:"#153c42",color:"white",padding:7}}>Dil ve bölge</th><th scope="col" style={{background:"#153c42",color:"white",padding:7}}>Anne / gövde</th><th scope="col" style={{background:"#153c42",color:"white",padding:7}}>Annem</th><th scope="col" style={{background:"#153c42",color:"white",padding:7}}>Kişi nasıl belirtiliyor?</th></tr></thead><tbody>{[["Ojibwe · Büyük Göller","maamaa","nimaamaa","ni- önde. Akrabalık adlarında kişiyle birlikte kullanılan biçim önemlidir."],["Klasik Nahuatl · Orta Meksika","nāntli","nonān","no- önde. Yalın biçimdeki -tli iyelikte düşer."],["Güney Keçuvası · Andlar","mama","mamay","-y sonda. Seslenme anlamı da bağlama göre incelenmeli."],["Aymara · Peru ve Bolivya","tayka","taykaja","-ja sonda. Biçim, ünlü düşmesi ve yöre bakımından kontrol edilmeli."],["Guaraní · Paraguay","sy","che sy","che ayrı yazılır. İyelik ilişkisi adın önünde belirtilir."]].map((r,i)=><tr key={r[0]} style={{background:i%2?"#e7eee9":"#fffaf0"}}>{r.map((v,j)=><td key={j} style={{padding:8}}>{v}</td>)}</tr>)}</tbody></table></div>
<p>Beş örnek beş ayrı dil ailesinden geliyor. Bu yüzden “Amerika’da anne böyle söylenir” diye tek bir biçim veremeyiz. Her birini kendi tarihî ve coğrafi bağlamında inceliyoruz.</p>
<h2>Andlar ile Anadolu arasında üç sözcüklük bir sınama</h2>
<p>Güney Keçuvasında <b>mama → mama-y → mama-y-ta</b> dizisini Türkçedeki <b>anne → anne-m → anne-m-i</b> dizisiyle yan yana getirelim. Son biçim iki örnekte de “annemi” diye çevrilebilir. Kısa çizgileri ek sınırlarını göstermek için biz koyduk.</p>
<p>İki örnekte önce kimin annesinden söz edildiğini, sonra sözcüğün cümlede nesne olduğunu öğreniyoruz. Kökler ve ekler farklı olsa da sıralama benziyor. Bu gözlemi “ev” sözcüğüyle sınayabiliriz. Keçuvada <em>wasi-y-ta</em>, Türkçede <em>ev-im-i</em> örnekleri aynı sıranın akrabalık adları dışında da aranabileceğini gösteriyor.</p>
<h2>YKOS · Kök ve hece çözümlemesi</h2><p>○ Çalışma örnekleri. Hece çizgileri söyleyişi, son sütun ise biçimlerin görev sınırlarını gösteriyor.</p><table style={{width:"100%",fontSize:16,textAlign:"left",color:"#16383b"}}><thead><tr><th>Biçim</th><th>Hece</th><th>Kök / taban</th><th>Kök ve ek</th></tr></thead><tbody>{[["annemi","an-ne-mi","anne","anne-m-i"],["anamı","a-na-mı","ana","ana-m-ı"],["mamayı","ma-ma-yı","mama","mama-y-ı"],["mamayta","ma-may-ta","mama","mama-y-ta"]].map(r=><tr key={r[0]}>{r.map((v,j)=><td key={j} style={{padding:"7px 2px",background:"#e7eee9"}}>{v}</td>)}</tr>)}</tbody></table><p>Türkiye Türkçesinde “mamayı” örneğinde mama yiyecek, y kaynaştırma sesidir. Güney Keçuvasında mamayta “annemi” demektir ve y iyelik bildirir. Aynı sesin görevini cümle belirler. Ma-ma tekrarı tek başına ma biçiminin tarihî kök olduğunu göstermez.</p><h2>Sondan eklemeli dillerde “annemi”</h2>
<p><strong>○ Dilbilgisi örnekleri · Kaynak denetimi açık.</strong> Kısa çizgiler çözümlemeyi gösterir. Önce tekil adı, ardından birinci tekil kişi iyeliğini ve son olarak belirtili nesne görevini karşılaştıralım.</p>
<ul><li>Türkçe · anne → anne-m → anne-m-i</li><li>Macarca · anya → anyá-m → anyá-m-at</li><li>Güney Keçuvası · mama → mama-y → mama-y-ta</li></ul>
<p>Macarcadaki son bölümde bağlayıcı ünlü ile nesne eki -t birlikte gösterildi. Fince bu karşılaştırmaya başka bir soru ekliyor. <em>Äitini tuli</em> “Annem geldi”, <em>Näin äitini</em> “Annemi gördüm” demektir. İki cümlede de aynı biçim kullanılır. Dolayısıyla Türkçede görülen her ek için başka bir dilde ayrı bir ses aramak yanıltıcı olabilir.</p>
<h2>Eklemeli dillerde aynı anlamın farklı yolları</h2>
<div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",textAlign:"left",fontSize:16,color:"#17383b"}}><thead><tr><th scope="col" style={{background:"#153c42",color:"white",padding:7}}>Dil</th><th scope="col" style={{background:"#153c42",color:"white",padding:7}}>Anne</th><th scope="col" style={{background:"#153c42",color:"white",padding:7}}>Annem</th><th scope="col" style={{background:"#153c42",color:"white",padding:7}}>Anneyi¹</th></tr></thead><tbody>{[["Türkiye Türkçesi","anne","annem","anneyi"],["Fince","äiti","äitini","äidin"],["Macarca","anya","anyám","anyát"],["Tamilce","ammā","eṉ ammā","ammāvai"],["Japonca","haha","watashi no haha","haha o"],["Korece","eomeoni","nae eomeoni","eomeonireul"]].map((r,i)=><tr key={r[0]} style={{background:i%2?"#e7eee9":"#fffaf0"}}>{r.map((v,j)=><td key={j} style={{padding:8}}>{v}</td>)}</tr>)}</tbody></table></div>
<p>¹ Son sütun, “Anneyi gördüm” gibi bir cümledeki nesneyi örnekliyor. Fince <em>äidin</em> olumlu, tamamlanmış bir görme olayında bütün nesne biçimidir. “Anneyi görmedim” derken <em>äitiä</em> kullanılır. Türkçede iki cümlede de “anneyi” deriz.</p>
<p>Macarca <em>anya → anyám</em> örneğinde ek gelirken son ünlü uzuyor. Türkçede <em>anne-m</em> ile Macarcada <em>anyá-m</em> sonundaki m dikkat çekiyor. Bu benzerliği sınamak için “annen” ve “annesi” biçimlerine de bakalım. Türkçede <b>annen, annesi</b> karşısında Macarcada <b>anyád, anyja</b> var. İlk kişideki benzerlik öteki kişilere aynı biçimde taşınmıyor.</p>
<p>Japoncada <em>haha</em> kişinin kendi annesinden söz ederken kullanılabilir. Annesine seslenen bir çocuk ise <em>okāsan</em> diyebilir. Korecede kendi annesinden söz ederken <em>uri eomeoni</em> yani kelimesi kelimesine “bizim annemiz” de duyulur. Bu nedenle tablodaki iyelik örnekleri her durumda en sık kullanılan hitap biçimini göstermez.</p>
<h2>Antik dillerde kök ve hece</h2><p>○ Ön inceleme. Hece sütunu önerilen okumanın seslendirilmesine dayanır. Tabletin işaret dizisini göstermez. İlk tanıklık tarihleri ve belge satırları açık.</p><table style={{width:"100%",fontSize:16,textAlign:"left",color:"#16383b"}}><thead><tr><th>Dil</th><th>Biçim</th><th>Hece</th><th>Gövde veya anlam</th></tr></thead><tbody>{[["Sümerce","ama","a-ma","ama · anne"],["Akadca","ummum","um-mum","umm- + -um · anne"],["Hititçe","annaš","an-naš","anna- + -š · anne"],["Luvice","anni-","an-ni","anne anlamlı gövde adayı"],["Hattice, Hurrice, Urartuca","Açık","Açık","Her dilde ayrı metin aranıyor."]].map(r=><tr key={r[1]}>{r.map((v,j)=><td key={j} style={{padding:"7px 2px",background:"#e7eee9"}}>{v}</td>)}</tr>)}</tbody></table><p>Akadca örneği Eski Babilce yalın biçimi, Hititçe örneği tekil yalın biçimi gösterir. Luvice için verilen gövdenin sonundaki çizgi bir ekin yerini açık bırakır. Hititçede ANNA ile Türkçede ANNE arasındaki benzerlik tarihli metinler ve başka sözcüklerde düzenli ses ilişkileriyle sınanmalıdır.</p><h2>Eski Anadolu ve Mezopotamya’da izlenecek ipuçları</h2>
<p><strong>○ Açık.</strong> Sümerce <em>ama</em> ve “annem” için <em>ama-ĝu₁₀</em> yazımını tarihli tabletlerde aramak, ad ile iyelik unsurunu ayırmaya yardımcı olabilir. Önce tablet numarasını, satırı ve bağlamı kaydetmek gerekiyor. Hattice, Hurrice ve Urartucada da özgün metindeki işaretin ses değeriyle çevirideki “anne” karşılığını ayrı kaydedeceğiz. Bu üçü için burada bir okuma önermiyoruz.</p>
<p>Bebeklerin dudaklarını kapatarak çıkarabildiği m sesi, dünyanın uzak bölgelerindeki anne adlarında birbirinden bağımsız ortaya çıkabilir. Ortak köken veya tarihî temas ihtimalini araştırırken başka sözcüklerde tekrarlanan ses ilişkilerini ve tarihli belgeleri de arıyoruz.</p>
<h2>Amerika için kaynak ve tanıklık takibi</h2>
<ul><li>Ojibwe · Minnesota Üniversitesi, <a href="https://ojibwe.lib.umn.edu/">The Ojibwe People’s Dictionary</a>. Konuşur ve yöre kayıtlarıyla <em>nimaamaa</em> biçimi araştırılacak.</li>
<li>Klasik Nahuatl · Alonso de Molina, <em>Vocabulario en lengua castellana y mexicana y mexicana y castellana</em> (1571). Ayrıca <a href="https://nahuatl.wired-humanities.org/">Oregon Üniversitesi Nahuatl sözlüğü</a>. Eski yazım ile modern uzunluk işaretleri ayrı tutulacak.</li>
<li>Keçuva · Diego González Holguín’in sözlüğü (1608) ile günümüz Güney Keçuvası örnekleri karşılaştırılacak.</li>
<li>Aymara · Ludovico Bertonio, <em>Vocabulario de la lengua aymara</em> (1612). <em>Tayka</em> ve iyelik biçimi için ayrı tanıklık aranacak.</li>
<li>Guaraní · Antonio Ruiz de Montoya, <em>Tesoro de la lengua guaraní</em> (1639). Tarihî yazım ve günümüz Paraguay kullanımı ayrı incelenecek.</li></ul>
<p>Bu yıllar sözlüklerin yayın tarihleridir. Sözcüklerin ilk kez o tarihlerde kullanıldığını göstermiyor. Karşı görüşleri özellikle iki noktada bekliyoruz. Verdiğiniz örnek anneden söz ederken mi, ona seslenirken mi kullanılıyor? Aynı iyelik biçimi “evim” gibi başka bir sözcükte de görülüyor mu?</p>
<h2>Kaynaklar ve açık sorular</h2>
<p>Karşılaştırma için Talat Tekin’in <em>Orhon Yazıtları</em> neşrinde Kül Tigin D 31, Kâşgarlı Mahmud’un <em>Dîvânu Lugâti’t-Türk</em> dizininde ana ve ög ile TDK’nin <em>Derleme Sözlüğü</em>ndeki yer bilgileri incelenecek. Bu sürümde baskı ve sayfa denetimi tamamlanmadı.</p>
<blockquote>Çocukken annenize nasıl seslenirdiniz? Bir başkasına ondan söz ederken hangi kelimeyi kullanırdınız?</blockquote>
<p>İki örnek cümleye yöreyi, yaklaşık yılı ve sözü hangi kuşaktan duyduğunuzu ekleyin. Tablodaki bir biçime itiraz ediyorsanız kendi söyleyişinizi ve varsa sözlük sayfasını belirtin. Kişisel hatıraları ve yazılı belgeleri ayrı değerlendireceğiz.</p>
<p><a href="/open-data?katki=elestiri">Görüş taslağı hazırlayın</a> · Form taslağı cihazınıza indirir. Merkeze otomatik gönderim henüz açık değil.</p>
<a href="/arsiv?dosya=gorus">Tüm makaleler</a></> : zamir ? <><p><strong>TÜDİTAM · Türkçenin Sıfır Noktası / Araştırma dosyası</strong><br/>14 Aralık 2026 · Açık inceleme · Sürüm 1</p>
<h1>BEN – SEN – O</h1>
<h2>Bir sözcük ne zaman bir kişinin yerini tutar?</h2>
<p>“O at yoruldu.” Bir de şöyle söyleyelim. “O yoruldu.” İlk cümlede hangi attan söz ettiğimizi gösteriyoruz. İkincisinde, daha önce sözünü ettiğimiz bir insanı da bir atı da tek sözcükle anabiliyoruz. İki cümlede de aynı sesi duyuyoruz. Peki bir yazıtta bu sesi bulduğumuzda hangi işleve tanıklık etmiş oluyoruz?</p>
<p>Türk dilinin 30 lehçesini karşılaştırırken karşımıza çıkan en önemli sorulardan biri bu. Bir biçimin ne zaman yazıya geçtiğini, hangi anlamda ve hangi görevde kullanıldığını ayrı ayrı izliyoruz.</p>
<p style={{padding:16,background:"#e4eee9"}}><strong>Okuma anahtarı</strong><br/>✓ Sayfa kontrol edildi — Belirtilen ifade, ilgili yayının erişilebilen sayfa metninde görüldü. Bu işaret, yazarın yorumunu veya ilk kullanım tarihini doğrulamaz.<br/>○ Açık — Özgün belge, sayfa, okuma ya da tarih için inceleme sürüyor. Her iki gruba da karşı görüş sunulabilir.</p>
<h2>Kazım Mirşan’ın dikkat çektiği ayrım</h2>
<p><strong>✓ Sayfa kontrol edildi · Proto-Türkçe Yazıtlar, s. 48, XVIII.</strong> Mirşan, 732 tarihli Kül Tigin yazıtını ele alırken MEN biçimini anıyor. “OL AT ANTA ÖLTİ” ve “OL ÖDKE” örneklerini veriyor. Burada OL’un kişi zamiri niteliğinin henüz açık olmadığı görüşünü aktarıyor.</p>
<p><strong>✓ Sayfa kontrol edildi · Sözlük Denemeleri, s. 79.</strong> Mirşan, “OL ÖDKE” ifadesini “o çağda (zamanda)” biçiminde açıklıyor. Aynı araştırmacının ikinci açıklaması ilk örneği anlamamıza yardım ediyor. İki yayın aynı ifadeyi aktardığı için onu bir kez sayıyoruz.</p>
<p><strong>YKOS değerlendirmesi.</strong> İlk örnekte OL, AT ile birlikte bir hayvanı, ikinci örnekte ÖD ile birlikte bir zamanı belirtiyor. İki kullanım da değerli. Bu örneklerden hareketle aynı çağda bağımsız üçüncü kişi kullanımının bulunup bulunmadığına karar veremeyiz. Bunun için OL’un tek başına bir varlığa gönderme yaptığı cümleleri de aramalıyız.</p>
<p><strong>✓ Metin görüldü · ○ Bağlantı açık.</strong> Mirşan aynı sayfanın XIX. maddesinde OLQUN biçimini OL ile ilişkilendiriyor. YKOS açısından ilk soru, önerilen okumanın işaret dizisinden nasıl elde edildiği. Yazıtın görüntüsü, yönü, sözcük sınırları ve benzer bağlamlardaki tekrarlar karşılaştırılmadan bu öneriye en eski tanıklık tarihi vermiyoruz.</p>
<h2>MEN ile BEN arasında bir tarih çizilebilir mi?</h2>
<p><strong>✓ Sayfa kontrol edildi · s. 48, XXI.</strong> Mirşan, Mevlânâ’ya atfettiği MEN ile Sultan Veled’e atfettiği “Türkçe bilseydüm ben eydeydüm size” dizesindeki BEN’i karşılaştırıyor. Geçiş için 1273 yılını öneriyor.</p>
<p><strong>○ Açık.</strong> Bir babanın ve oğlunun kullandığı iki biçim, aynı dönemde iki söyleyişin bir arada yaşayabilmesi ihtimalini de gündeme getiriyor. Bölge, eserin dili, nüshanın tarihi ve kopyayı yazanın tercihleri ayrı ayrı incelenmeli. 1273’ü bütün Türk dili için ortak değişim tarihi olarak almadık.</p>
<p>Bu önerinin önemli bir sınaması Tonyukuk I, batı yüzü 1. satırdaki “ben özüm” okumasıdır. Bu okuma özgün işaretler üzerinden doğrulanırsa BEN’in 13. yüzyıldan çok önceki bir örneğiyle karşılaşırız. Kül Tigin güney 8’deki SEN içinse sözün yüklemle ilişkisi incelenmeli. Her iki satır da bu sürümde edisyon kontrolüne açık.</p>
<h2>Türk Dili · 30 lehçede üç tekil kişi</h2>
<p>Her satırda tek bir karşılaştırma biçimi seçildi. Latin harflerine aktarım sadeleştirildi. Aynı lehçedeki öteki söyleyişler, ağızlar ve çekimli biçimler bu sayımın dışında. ○ işareti, üç biçimin de ilgili gramer veya sözlük sayfası üzerinden denetim beklediğini bildirir.</p>
<div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:16,color:"#17383b",textAlign:"left"}}><caption>YKOS ön tablosu · 90 biçim kaydı</caption><thead><tr>{["Lehçe","BEN","SEN","O","Durum"].map(t=><th key={t} style={{padding:7,background:"#153c42",color:"white"}}>{t}</th>)}</tr></thead><tbody>{[["Türkiye","ben","sen","o"],["Azerbaycan","mən","sən","o"],["Türkmen","men","sen","ol"],["Gagavuz","bän","sän","o"],["Kazak","men","sen","ol"],["Kırgız","men","sen","al"],["Özbek","men","sen","u"],["Yeni Uygur","men","sen","u"],["Karakalpak","men","sen","ol"],["Nogay","men","sen","ol"],["Kumuk","men","sen","ol"],["Karaçay-Balkar","men","sen","ol"],["Kırım Tatar","men","sen","o"],["Kazan Tatar","min","sin","ul"],["Başkurt","min","hin","ul"],["Karay (Trakay)","men","sen","ol"],["Çuvaş","epĕ","esĕ","văl"],["Saha","min","en","kini"],["Dolgan","min","en","kini"],["Tuva","men","sen","ol"],["Tofa","men","sen","ol"],["Hakas","min","sin","ol"],["Şor","men","sen","ol"],["Altay (Güney)","men","sen","ol"],["Salar","men","sen","u"],["Sarı Uygur (Batı)","men","sen","ol"],["Halaç","män","sän","u"],["Kaşkay","män","sän","o"],["Horasan","män","sän","o"],["Kırımçak","men","sen","o"]].map((r,i)=><tr key={r[0]} style={{background:i%2?"#e7eee9":"#fffaf0"}}>{r.map((x,j)=><td key={j} style={{padding:7}}>{x}</td>)}<td>○ Açık</td></tr>)}</tbody></table></div>
<h2>Tabloda ne görüyoruz?</h2>
<p>Bu yazımlarla 30 satırın 18’inde <b>men</b>, 19’unda <b>sen</b>, 13’ünde <b>ol</b> var. Üçünü birlikte taşıyan satır sayısı <b>12</b>. Sayarken mən, män ve min biçimlerini men ile birleştirmedik. Sayılar yalnızca bu tablodaki tercihleri gösteriyor. Konuşur sayısını, dilin yaşını veya bir köken olasılığını ölçmüyor.</p>
<p>Kazak ve Kırgız satırlarında ilk iki biçim aynıyken üçüncü biçim ol ve al olarak ayrılıyor. Kazan Tatar ve Başkurt satırlarında ise min ile ul ortak, ikinci kişi sin ve hin. Böyle bir farkı açıklamak için aynı ses ilişkisinin zamir dışındaki sözcüklerde de düzenli olarak görülüp görülmediğini araştırmak gerekir.</p>
<h2>Bir de çekimlere bakalım</h2>
<p>Türkiye Türkçesinde ben, beni, bana, benim biçimlerini sen, seni, sana, senin ile yan yana getirelim. Yönelme biçiminde her iki dizide de ünlü değişiyor. Üçüncü kişide o, onu, ona, onun dizisinde n ortaya çıkıyor. Yalnızca yalın biçime dayalı karşılaştırma bu ilişkileri görünmez kılar. Bir sonraki sınama, aynı çekim dizilerini tarihli metinlerde izlemek.</p>
<h2>YKOS · Kök ve hece çözümlemesi</h2><p>○ Çalışma örnekleri. Hece çizgileri söyleyişi, son sütun ise biçimlerin görev sınırlarını gösteriyor.</p><table style={{width:"100%",fontSize:16,textAlign:"left",color:"#16383b"}}><thead><tr><th>Biçim</th><th>Hece</th><th>Kök / taban</th><th>Kök ve ek</th></tr></thead><tbody>{[["benim","be-nim","ben","ben-im"],["senin","se-nin","sen","sen-in"],["evim","e-vim","ev","ev-im"],["evin","e-vin","ev","ev-in"]].map(r=><tr key={r[0]}>{r.map((v,j)=><td key={j} style={{padding:"7px 2px",background:"#e7eee9"}}>{v}</td>)}</tr>)}</tbody></table><p>“Benim evim” sözünde ilk -im zamirin ilgi hâlini, ikinci -im evin kime ait olduğunu bildirir. Be ve se ilk hecelerdir. Bunları bağımsız tarihî kök saymak için ayrıca belge gerekir.</p><h2>Sondan eklemeli dillerde BEN ve SEN</h2>
<p><strong>○ Karşılaştırma örnekleri · Kaynak kontrolü açık.</strong> Kişiyi bağımsız zamir dışında bir de “evim / evin” üzerinden izleyelim. Türkçede ev-im / ev-in, Macarcada ház-am / ház-ad, Fincede talo-ni / talo-si, Güney Keçuvasında wasi-y / wasi-yki. Burada “evin” sözü “senin evin” anlamındadır. Aynı görev farklı seslerle karşılanabilir. <a href="/arsiv?dosya=ana-anne">ANA – ANNE dosyasında</a> bu karşılaştırmayı akrabalık adlarına genişletiyoruz.</p>
<h2>Antik dillerde kök ve hece</h2><p>○ Ön inceleme. Hece sütunu önerilen okumanın seslendirilmesine dayanır. Tabletin işaret dizisini göstermez. İlk tanıklık tarihleri ve belge satırları açık.</p><table style={{width:"100%",fontSize:16,textAlign:"left",color:"#16383b"}}><thead><tr><th>Dil</th><th>Biçim</th><th>Hece</th><th>Gövde veya anlam</th></tr></thead><tbody>{[["Akadca","anāku","a-nā-ku","ben"],["Akadca","atta","at-ta","sen · eril"],["Akadca","atti","at-ti","sen · dişil"],["Hititçe","apāš","a-pāš","apā- + -š · işaret"],["Hattice, Luvice, Urartuca","Açık","Açık","Bağımsız biçim ile bağlı kişi işareti ayrı araştırılacak."]].map(r=><tr key={r[1]}>{r.map((v,j)=><td key={j} style={{padding:"7px 2px",background:"#e7eee9"}}>{v}</td>)}</tr>)}</tbody></table><p>Akadca anāku sözcüğünü üç heceye ayırmak üç anlamlı kök bulduğumuz anlamına gelmez. Hurrice ve Sümerce örneklerinde çevriyazı ile ses yapısı ayrıca kontrol edilecek.</p><h2>Beş antik dilde karşılaştırma</h2>
<p><strong>○ Bütün satırlar açık.</strong> Aşağıdaki dönemler genel dil evreleridir. Tek tek sözcüklerin ilk görüldüğü tarih henüz belirlenmedi. Parantezlerdeki eserler sayfa denetimi için seçildi.</p>
<ul>
<li><b>Sümerce</b> · Güney Mezopotamya, MÖ 3–2. binyıl. ĝe₂₆-e / za-e / a-ne. Üçüncü kişide insan sınıfı dikkate alınmalı. (Bram Jagersma, A Descriptive Grammar of Sumerian, 2010.)</li>
<li><b>Eski Babil Akadcası</b> · Mezopotamya, MÖ 20–16. yüzyıllar. anāku / atta, atti / šū, šī. İkinci ve üçüncü kişide eril ve dişil biçimler ayrı kaydedilmeli. (John Huehnergard, A Grammar of Akkadian, 2011.)</li>
<li><b>Hititçe</b> · Orta Anadolu, MÖ 17–13. yüzyıllar. ūk / zīk / apāš. Son biçimin işaret ve gönderim görevleri cümle içinde ayrılmalı. (Hoffner ve Melchert, A Grammar of the Hittite Language, I, 2008.)</li>
<li><b>Hurrice</b> · Kuzey Mezopotamya, MÖ 2. binyıl. ište / fe. Ön tabloda üçüncü kişi için yazılan manni’nin işlevi belirsiz. Doğrudan “o” karşılığı olarak kullanmıyoruz. (Ilse Wegner, Hurritisch, 2000.)</li>
<li><b>Attika Yunancası</b> · MÖ 5–4. yüzyıllar. ἐγώ / σύ. ἐκεῖνος, ἐκείνη, ἐκεῖνο uzak işaret biçimleridir. Türkçedeki tek bir O satırına indirgenmeleri anlam farklarını örter. (H. W. Smyth, A Greek Grammar for Colleges, 1920.)</li>
</ul>
<h2>Kaynak ve tanıklık sınırı</h2>
<p>Türk dili için inceleme listesinde Johanson ve Csató’nun The Turkic Languages (1998), Ercilasun’un editörlüğündeki Türk Lehçeleri Grameri (2007), Языки народов СССР, II (1966) ve Erdal’ın A Grammar of Old Turkic (2004) eserleri bulunuyor. İlgili sayfalar ve baskılar henüz karşılaştırılmadı. Mirşan için verilen sayfalar incelenen nüshaların basılı numaralarıdır.</p>
<p>Çalışma tablosundaki 113 kayıt, 90 çağdaş biçim, 4 Eski Türkçe biçim ve 19 antik dil kaydından oluşuyor. Varyantlar ayrı sayıldı. Bir kaydın tabloda yer alması onun en eski örnek olarak doğrulandığı anlamına gelmiyor.</p>
<h2>YKOS Bağımsız Okuma İlkesi</h2>
    <blockquote>Her araştırmacının tekniği YKOS için önemlidir. Çünkü YKOS kendi okumasını yapar. Her ipucu çözüme götürebilir.<br/><small>Yaşar Kaba · YKOS Kurucusu</small></blockquote>
<h2>Karşı görüşe açık iki soru</h2>
<p>OL’un bir adı nitelemeden tek başına bir kişiye gönderme yaptığı en erken tarihli cümle hangisi? MEN ile BEN aynı dönemde, aynı coğrafyada, hatta aynı metinde yan yana görülüyor mu?</p>
<p>Katkılarda eserin adı, baskısı, sayfası, yazıtın yüzü ve satırı, özgün biçim, önerilen okuma ve gerekçesi birlikte verildiğinde farklı okumaları aynı belge üzerinden tartışabiliriz.</p>
<p><a href="/open-data?katki=elestiri">Görüş ve eleştiri taslağı hazırla</a> · Taslağı cihazınıza indirebilirsiniz. Bu form yazıyı merkeze iletmiyor.</p>
<a href="/arsiv?dosya=gorus">Tüm makaleler</a></> : tas ? <>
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
    <h2>Tüm makaleler</h2><a className="row" href="/arsiv?dosya=kumanlar">Kumanların izinde 3800 yıllık bir tarih sorusu<br/><small>14 Aralık 2026 · Dicle, Kapadokya ve Göyçe · Araştırmaya açık</small></a><a className="row" href="/arsiv?dosya=ana-anne">ANA – ANNE · Evde annemize nasıl sesleniyoruz?<br/><small>14 Aralık 2026 · 21 lehçe kaydı · MAMA yöre araştırması · Amerika, Asya ve Avrupa</small></a>
<a className="row" href="/arsiv?dosya=ben-sen-o">BEN – SEN – O · Türk dilinin 30 lehçesinde kişi zamirleri<br/><small>14 Aralık 2026 · Beş antik dille karşılaştırma · Görüşe açık</small></a>
    <a className="row" href="/arsiv?dosya=tas">Türkçenin Sıfır Noktası — Kumsaldaki Taşın Doğduğu Dağ<br/><small>Yaşar Kaba · Gazeteci-Yazar</small></a>
    <a className="row" href="/arsiv?dosya=luviler">Luviler Gerçekten Kimdi?<br/><small>TÜDİTAM · Tartışma dosyası</small></a>
    <h2>YKOS Bağımsız Okuma İlkesi</h2>
    <blockquote>Her araştırmacının tekniği YKOS için önemlidir. Çünkü YKOS kendi okumasını yapar. Her ipucu çözüme götürebilir.<br/><small>Yaşar Kaba · YKOS Kurucusu</small></blockquote><h2>YKOS dil karşılaştırmalarında kapsam</h2>
<p>Her karşılaştırmalı dil dosyasında Türk dilinin lehçeleriyle birlikte sondan eklemeli dilleri de inceliyoruz. Amerika’nın yerli dillerine, özellikle Andlar’daki Keçuva ve Aymara örneklerine yer veriyoruz. Bir biçim henüz belgelenememişse soruyu açık bırakıyoruz.</p>
<p><b>Antik diller.</b> Her karşılaştırmada Anadolu ve Mezopotamya’nın eski yazılı kaynaklarını da araştırıyoruz. Hattice, Hurrice, Urartuca, Hititçe, Luvice, Sümerce ve Akadca için özgün işaret, çevriyazı, önerilen okuma, hece, kök, ek, anlam, tarih ve coğrafya ayrı kaydedilir. En eski belgeli örneği belirlemek için belge numarası ve satır aranır. Okuması bilinmeyen alan açık kalır.</p>
<p><b>YKOS kök ve hece incelemesi.</b> Her örnekte sözcüğün kaynakta görülen biçimini, hecelerini, kök veya gövdesini ve eklerini ayrı gösteriyoruz. Tarihî kök önerisini belgedeki biçimden ayrı kaydediyoruz. Hece benzerliklerini anlam, ses düzeni, tarih ve coğrafyayla birlikte sınıyoruz.</p>
<p>Kök, iyelik, çoğul ve hâl eklerinin görevlerini ve sırasını ayrı kaydediyoruz. Ön ekleri, bağımsız sözcükleri ve ilgeçleri de kendi görevleriyle gösteriyoruz. Benzer ek sırası tek başına ortak köken veya aktarım yönü belirlemez.</p>
<h2>Yayın ilkelerimiz</h2>
    <p>Yayın ilkelerimize, hukuka ve kişilik haklarına uygun olarak tarafımıza ulaşan tüm makaleleri yayımlamayı amaçlıyoruz. Yayımlanan makalelerde ifade edilen görüşler yazarlarına aittir.</p>
    <h2>Açık Veri Girişi</h2>
    <p>Yazınızı hazırlayıp cihazınıza indirebilirsiniz. Taslaklar henüz TÜDİTAM’a iletilmiyor.</p>
    <nav><a href="/open-data?katki=makale">Makale taslağı hazırla</a><a href="/open-data?katki=elestiri">Görüş ve eleştiriler</a></nav>
    <blockquote>Bizimle aynı düşünmek zorunda değilsiniz. Yeter ki düşüncelerinizi bizimle paylaşın.</blockquote>
    </>}
    </article></main>;
}
