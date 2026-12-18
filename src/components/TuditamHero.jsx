import React, { useRef, useState } from "react";

const VIDEO_SRC = "/tuditam_manset_650x380.mp4";
const POSTER_SRC = "/image_4dc417.jpg";

export default function TuditamHero() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [mediaUnavailable, setMediaUnavailable] = useState(false);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video || mediaUnavailable) return;

    try {
      if (video.paused) {
        await video.play();
      } else {
        video.pause();
      }
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <section className="tuditam-hero" aria-labelledby="tuditam-hero-title">
      {!mediaUnavailable ? (
        <video
          ref={videoRef}
          className="tuditam-hero__media"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={POSTER_SRC}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => setMediaUnavailable(true)}
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
      ) : (
        <div className="tuditam-hero__fallback" role="img" aria-label="Üsküdar İnkılap ve İstiklal Anıtı dijital arşiv manşeti">
          <span aria-hidden="true">🏛️</span>
        </div>
      )}

      <div className="tuditam-hero__overlay" aria-hidden="true" />

      <div className="tuditam-hero__top">
        <div className="tuditam-hero__kicker">
          Gazeteciler Sosyal Sorumluluk Projeleri Derneği Kuruluşudur
        </div>
        {!mediaUnavailable ? (
          <button
            type="button"
            className="tuditam-hero__button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Manşet videosunu duraklat" : "Manşet videosunu oynat"}
          >
            {isPlaying ? "Duraklat" : "Oynat"}
          </button>
        ) : null}
      </div>

      <div className="tuditam-hero__bottom">
        <h2 id="tuditam-hero-title" className="tuditam-hero__title">
          Türk Dilleri ve Tarihi Araştırma Merkezi
        </h2>
        <p className="tuditam-hero__subtitle">
          1961–1973: Üsküdar Anıtı — 12 Yıllık Direnç ve Tanıklık (TÜDİTAM Dijital Arşivi)
        </p>
      </div>

      <style>{`
        .tuditam-hero {
          position: relative;
          width: min(650px, 100%);
          aspect-ratio: 650 / 380;
          margin: 0 auto 12px;
          overflow: hidden;
          border: 1.5px solid #c9a635;
          border-radius: 10px;
          background: #0b1320;
          box-shadow: 0 10px 28px rgba(5, 5, 5, 0.45);
          font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
          isolation: isolate;
        }

        .tuditam-hero__media,
        .tuditam-hero__fallback {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center 22%;
        }

        .tuditam-hero__fallback {
          display: grid;
          place-items: center;
          color: rgba(201, 166, 53, 0.68);
          font-size: clamp(64px, 16vw, 118px);
          background:
            radial-gradient(circle at 50% 38%, rgba(201, 166, 53, 0.2), transparent 34%),
            linear-gradient(145deg, #172337, #0b1320 58%, #050505);
        }

        .tuditam-hero__overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background:
            linear-gradient(180deg, rgba(11, 19, 32, 0.72) 0%, rgba(11, 19, 32, 0) 28%, rgba(5, 5, 5, 0) 56%, rgba(5, 5, 5, 0.88) 100%);
        }

        .tuditam-hero__top {
          position: absolute;
          z-index: 2;
          inset: 0 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 16px 8px;
        }

        .tuditam-hero__kicker {
          color: #f3f4f6;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
        }

        .tuditam-hero__button {
          flex: 0 0 auto;
          padding: 4px 10px;
          border: 1px solid #c9a635;
          border-radius: 999px;
          color: #ffd700;
          background: rgba(5, 5, 5, 0.72);
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }

        .tuditam-hero__button:hover,
        .tuditam-hero__button:focus-visible {
          color: #050505;
          background: #c9a635;
          outline: 2px solid #ffd700;
          outline-offset: 2px;
        }

        .tuditam-hero__bottom {
          position: absolute;
          z-index: 2;
          inset: auto 0 0;
          padding: 12px 16px 13px;
          border-top: 1px solid #c9a635;
          background: rgba(5, 5, 5, 0.76);
          backdrop-filter: blur(2px);
        }

        .tuditam-hero__title {
          margin: 0 0 3px;
          color: #ffd700;
          font-size: 18px;
          font-weight: 800;
          line-height: 1.2;
        }

        .tuditam-hero__subtitle {
          margin: 0;
          color: #e5e7eb;
          font-size: 12.5px;
          line-height: 1.35;
        }

        @media (max-width: 480px) {
          .tuditam-hero__top {
            padding: 8px 10px;
          }

          .tuditam-hero__bottom {
            padding: 9px 10px 10px;
          }

          .tuditam-hero__title {
            font-size: 15px;
          }

          .tuditam-hero__subtitle {
            font-size: 11px;
          }

          .tuditam-hero__kicker {
            max-width: 72%;
            font-size: 9.5px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .tuditam-hero__media {
            display: none;
          }

          .tuditam-hero__fallback {
            display: grid;
          }
        }
      `}</style>
    </section>
  );
}
