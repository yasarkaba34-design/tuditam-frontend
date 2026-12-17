// src/components/ReadingPanel.jsx
import React, { useState, useEffect, useRef } from "react";
import { translations } from "../data/i18n";
import { defaultArchiveArticles } from "../data/ykosDataService";
import ShareButtons from "./ShareButtons";

// Sizin hazırladığınız temiz ve kararlı embed dönüştürücü fonksiyon
export const getEmbedUrl = (url) => {
  if (!url) return null;
  let id = "";
  if (url.includes("youtu.be/")) {
    id = url.split("youtu.be/")[1].split("?")[0];
  } else if (url.includes("v=")) {
    id = url.split("v=")[1].split("&")[0];
  } else if (url.includes("embed/")) {
    id = url.split("embed/")[1].split("?")[0];
  }
  return id ? `https://www.youtube.com/embed/${id}` : url;
};

const readsData = [
  {
    id: 1,
    title: "Göbeklitepe T-Sütunu YKOS Okuması",
    category: "Arkeolojik Okuma Katmanı",
    period: "M.Ö. 9600",
    location: "Şanlıurfa, Anadolu",
    summary: "Göbeklitepe T-sütunları üzerindeki ikil sembollerin YKOS kök hece ve damga yöntemiyle okunması.",
    content: `Göbeklitepe T-sütunları üzerinde yer alan 'H' ve 'C' piktogramları ile hayvan rölyefleri, geleneksel arkeolojik yaklaşımların aksine birer süsleme değil, Ön-Türkçe kök hece dizgesine dayalı kavramsal metinlerdir.`
  }
];

export default function ReadingPanel({ content, currentLang = "TR" }) {
  const [imageExpanded, setImageExpanded] = useState(false);
  const imageTriggerRef = useRef(null);
  const closeImage = () => {
    setImageExpanded(false);
    imageTriggerRef.current?.focus();
  };

  useEffect(() => {
    if (!imageExpanded) return undefined;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setImageExpanded(false);
        imageTriggerRef.current?.focus();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [imageExpanded]);

  const [adminRecords, setAdminRecords] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("ykos_admin_records") || "[]");
      setAdminRecords(saved);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const t = translations[currentLang] || translations["TR"];
  const staticItems = [...(t.verifiedItems || []), ...(t.cards || [])];
  const requestedId = typeof content === "object"
    ? content?.id
    : content;
  const requestedTitle = typeof content === "object"
    ? (content?.title || content?.baslik)
    : null;

  const currentItem = content
    ? adminRecords.find((record) => String(record.id) === String(requestedId)) ||
      defaultArchiveArticles.find((item) => String(item.id) === String(requestedId)) ||
      staticItems.find((item) => String(item.id) === String(requestedId)) ||
      adminRecords.find((record) => (record.title || record.baslik) === String(requestedId)) ||
      defaultArchiveArticles.find((item) => item.title === String(requestedId)) ||
      staticItems.find((item) => item.title === String(requestedId)) ||
      (requestedTitle
        ? adminRecords.find((record) => (record.title || record.baslik) === requestedTitle) ||
          defaultArchiveArticles.find((item) => item.title === requestedTitle) ||
          staticItems.find((item) => item.title === requestedTitle)
        : null)
    : null;

  if (!currentItem) {
    return (
      <div style={{ padding: "28px 20px", color: "#e2e8f0", maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ background: "#050811", border: "1.5px solid #ffd700", borderRadius: "12px", padding: "25px" }}>
          <h1 style={{ color: "#ffd700", marginTop: 0 }}>İçerik bulunamadı</h1>
          <p>Bu bağlantıdaki kayıt bu sitede yayımlanmıyor ya da adresi değişmiş olabilir.</p>
          <a href="/" style={{ color: "#38bdf8" }}>TÜDİTAM’a dön</a>
        </div>
      </div>
    );
  }

  const itemTitle = currentItem.title || currentItem.baslik || "Başlıksız Kayıt";
  const itemCategory = currentItem.category || currentItem.icerikTuru || currentItem.kategori || currentItem.tag || "YKOS Arşiv";
  
  // İçerik metni (admin contenti veya statik desc / summary)
  const itemContent = currentItem.content || currentItem.icerik || currentItem.kapsamliAnaliz || currentItem.summary || currentItem.ozet || currentItem.aciklama || currentItem.desc || "Bu içerik için detaylı metin henüz eklenmemiştir.";
  
  const itemImage = currentItem.image || currentItem.kapakGorseli || currentItem.gorsel || currentItem.imageUrl || currentItem.resim || "";
  const itemVideo = currentItem.videoUrl || currentItem.video || currentItem.videoBaglantisi || "";

  const videoEmbedUrl = getEmbedUrl(itemVideo);


  return (
    <div style={{ padding: "20px", color: "#fff", fontFamily: "Segoe UI, sans-serif", maxWidth: "900px", margin: "0 auto" }}>
      <div
        style={{
          backgroundColor: "#050811",
          border: "1.5px solid #ffd700",
          borderRadius: "12px",
          padding: "25px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.8)"
        }}
      >
        <div
          style={{
            borderBottom: "1px solid rgba(255, 215, 0, 0.3)",
            paddingBottom: "15px",
            marginBottom: "20px"
          }}
        >
          {/* ÜST KISIM: KATEGORİ VE PAYLAŞ BUTONU */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
            <span
              style={{
                backgroundColor: "rgba(255, 215, 0, 0.15)",
                color: "#ffd700",
                border: "1px solid #ffd700",
                padding: "4px 12px",
                borderRadius: "20px",
                fontSize: "0.75rem",
                fontWeight: "bold"
              }}
            >
              {itemCategory}
            </span>


          </div>

          <h1 style={{ color: "#ffd700", fontSize: "1.8rem", margin: "15px 0 6px 0" }}>
            {itemTitle}
          </h1>

          <div style={{ fontSize: "0.85rem", color: "#38bdf8", display: "flex", gap: "15px" }}>
            {currentItem.period && <span>⏳ {currentItem.period}</span>}
            {currentItem.location && <span>📍 {currentItem.location}</span>}
            {currentItem.date && <span>📅 {currentItem.date}</span>}
          </div>
        </div>

        {/* Manşet Görseli */}
        {itemImage && (
          <div style={{ marginBottom: "20px", textAlign: "center" }}>
            <button
              ref={imageTriggerRef}
              type="button"
              aria-haspopup="dialog"
              aria-expanded={imageExpanded}
              aria-label={"Görseli büyüt: " + itemTitle}
              onClick={() => setImageExpanded(true)}
              style={{ display: "inline-block", position: "relative", maxWidth: "100%", padding: 0, border: 0, borderRadius: "8px", background: "transparent", cursor: "zoom-in" }}
            >
              <img
                src={itemImage}
                alt={itemTitle}
                style={{ display: "block", maxWidth: "100%", maxHeight: "400px", borderRadius: "8px", border: "1px solid #ffd700", objectFit: "cover" }}
              />
              <span aria-hidden="true" style={{ position: "absolute", right: "10px", bottom: "10px", padding: "6px 10px", borderRadius: "999px", color: "#fff", background: "rgba(3, 7, 18, 0.84)", fontSize: "0.8rem", fontWeight: 700 }}>
                ⛶ Büyüt
              </span>
            </button>
          </div>
        )}

        {imageExpanded && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={"Büyütülmüş görsel: " + itemTitle}
            onClick={closeImage}
            style={{ position: "fixed", inset: 0, zIndex: 10000, display: "flex", alignItems: "center", justifyContent: "center", padding: "64px 24px 24px", boxSizing: "border-box", background: "rgba(0, 0, 0, 0.93)", cursor: "zoom-out" }}
          >
            <button
              type="button"
              aria-label="Büyütülmüş görseli kapat"
              onClick={(event) => { event.stopPropagation(); closeImage(); }}
              style={{ position: "absolute", top: "16px", right: "20px", width: "44px", height: "44px", border: "1px solid rgba(255,255,255,0.7)", borderRadius: "50%", color: "#fff", background: "rgba(20,20,20,0.85)", fontSize: "28px", lineHeight: 1, cursor: "pointer" }}
            >
              ×
            </button>
            <img
              src={itemImage}
              alt={itemTitle}
              onClick={(event) => event.stopPropagation()}
              style={{ display: "block", maxWidth: "min(96vw, 1800px)", maxHeight: "calc(100vh - 96px)", width: "auto", height: "auto", objectFit: "contain", cursor: "default" }}
            />
          </div>
        )}

        <ShareButtons title={itemTitle} />

        {/* Detay Metni */}
        <div
          style={{
            fontSize: "1rem",
            lineHeight: "1.7",
            color: "#e2e8f0",
            whiteSpace: "pre-line"
          }}
        >
          {itemContent.includes("<") ? (
            <div dangerouslySetInnerHTML={{ __html: itemContent }} />
          ) : (
            itemContent
          )}
        </div>

        {/* 🎥 VİDEO OYNATICI (Sayfanın En Altında) */}
        {videoEmbedUrl && (
          <div style={{ marginTop: "32px", borderTop: "1px solid rgba(255, 215, 0, 0.3)", paddingTop: "20px" }}>
            <h3 style={{ color: "#ffd700", fontSize: "1.1rem", marginBottom: "12px", textTransform: "uppercase" }}>
              🎥 İlgili Sunum / Video Arşivi
            </h3>
            <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden", borderRadius: "8px", border: "1.5px solid #ffd700" }}>
              <iframe
                src={videoEmbedUrl}
                title="YKOS Video Oynatıcı"
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        <aside lang="tr" style={{ marginTop: "2rem", padding: "1rem", borderLeft: "3px solid #ffd700", background: "#142337", color: "#e2e8f0", lineHeight: 1.65 }}>
          <strong style={{ color: "#fff" }}>Araştırmaya katkıda bulunun</strong>
          <p style={{ margin: "0.5rem 0" }}>
            Araştırmacılar ve alan uzmanları, bu makalenin konusuyla ilgili bulgularını, belgelerini ve kaynaklarını{" "}
            <a href="/open-data" target="_blank" rel="noopener noreferrer" style={{ color: "#ffd700", fontWeight: 700, textDecoration: "underline" }}>Açık Veri formu</a>{" "}
            üzerinden paylaşabilir. Lütfen açıklamada makalenin başlığını belirtin.
          </p>
          <p style={{ margin: 0 }}>Gönderiniz yöneticiye iletilir. Yönetici gönderinizi inceleyip onayladıktan sonra yayımlanır.</p>
        </aside>
      </div>
    </div>
  );
}
