"use client";
import { useState, useEffect, useCallback } from "react";
import TrackingHub from "./TrackingHub";

interface Banner {
  src: string;
  caption: string;
  sub: string;
}

const bannerImages: Banner[] = [
  { src: "/images/banner/banner-1.webp", caption: "Depo Kalianak 55A", sub: "Container Depot, Maintenance & Repair" },
  { src: "/images/banner/banner-2.webp", caption: "Customs Hoarding Yard", sub: "Dipercaya Bea Cukai untuk TPP / TPS PLP" },
  { src: "/images/banner/banner-3.webp", caption: "Reach Stacker 45T", sub: "Handling Equipment Berkapasitas Besar" },
  { src: "/images/banner/banner-4.webp", caption: "Reefer Container", sub: "88 Plug Points untuk Kontainer Berpendingin" },
  { src: "/images/banner/banner-5.webp", caption: "Container Flow", sub: "Pelacakan Gate-In / Gate-Out Real-Time" },
  { src: "/images/banner/banner-6.webp", caption: "Warehouse & LCL", sub: "Gudang Konsolidasi Modern" },
  { src: "/images/banner/banner-7.webp", caption: "Depo Kalianak 108i", sub: "Ekspansi Fasilitas 15.000 m²" },
];

const SLIDE_INTERVAL = 5000; // ms per slide

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((i: number) => {
    setCurrent(((i % bannerImages.length) + bannerImages.length) % bannerImages.length);
  }, []);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  // Auto-slide — key interval direstart tiap ganti slide supaya progress bar sinkron
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % bannerImages.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [paused, current]);

  return (
    <section className="relative pt-16 sm:pt-20 pb-28 sm:pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
      {/* ===== Slideshow Background (geser horizontal) ===== */}
      <div
        className="absolute inset-0 z-0"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Track slides */}
        <div
          className="flex h-full w-full transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {bannerImages.map((banner) => (
            <div key={banner.src} className="relative w-full h-full shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={banner.src}
                alt={banner.caption}
                className="w-full h-full object-cover object-center"
              />
              {/* Caption per slide — tampil di semua ukuran */}
              <div className="absolute bottom-5 left-4 sm:bottom-10 sm:left-10 max-w-[60%]">
                <span className="inline-block px-2.5 py-1 bg-brand-orange text-white text-[10px] sm:text-xs font-bold rounded-full mb-2">
                  {String(current + 1).padStart(2, "0")} / {bannerImages.length}
                </span>
                <p className="text-white font-extrabold text-sm sm:text-2xl tracking-tight drop-shadow-lg leading-snug">
                  {banner.caption}
                </p>
                <p className="text-brand-orange font-semibold text-[10px] sm:text-sm mt-0.5 drop-shadow">
                  {banner.sub}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Overlay navy — lebih transparan supaya gambar terlihat */}
        <div className="absolute inset-0 bg-brand-navy/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/10 to-transparent opacity-90" />
      </div>

      {/* ===== Nav Arrows (desktop saja biar mobile bersih) ===== */}
      <button
        onClick={prev}
        aria-label="Banner sebelumnya"
        className="hidden sm:flex absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-brand-orange border border-white/20 text-white items-center justify-center backdrop-blur-sm transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        aria-label="Banner berikutnya"
        className="hidden sm:flex absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-brand-orange border border-white/20 text-white items-center justify-center backdrop-blur-sm transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* ===== Indicator Dots + Progress ===== */}
      <div className="absolute bottom-20 sm:bottom-24 lg:bottom-32 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
        {bannerImages.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Banner ${i + 1}`}
            className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-500 ${
              i === current ? "w-8 bg-white/25" : "w-1.5 bg-white/40 hover:bg-white/70"
            }`}
          >
            {i === current && !paused && (
              <span
                className="absolute inset-y-0 left-0 bg-brand-orange rounded-full"
                style={{ animation: `dot-progress ${SLIDE_INTERVAL}ms linear forwards` }}
              />
            )}
          </button>
        ))}
      </div>

      {/* ===== Content ===== */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-8 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[11px] sm:text-xs font-semibold tracking-wide mb-4 sm:mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-brand-orange mr-2 animate-pulse"></span>
              ISO 9001-28000 Certified Partner
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4 sm:mb-6 leading-tight">
              Layanan Logistik & <br className="hidden sm:block"/>
              <span className="text-brand-orange">Depo Kontainer</span> Terintegrasi.
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-white/80 mb-6 sm:mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Portal informasi resmi dan pelacakan status operasional PT Primamas Segara Unggul. Optimalkan efisiensi rantai pasok Anda dengan sistem yang transparan dan andal.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-3 sm:space-y-0 sm:space-x-4">
              <a href="#fasilitas" className="w-full sm:w-auto px-8 py-3.5 bg-brand-orange hover:bg-brand-orange/90 text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-brand-orange/30 text-center">
                Lihat Fasilitas Kami
              </a>
              <a href="/contact" className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-semibold transition-all backdrop-blur-sm text-center">
                Informasi Kontak
              </a>
            </div>
          </div>

          {/* Tracking Hub Widget */}
          <div className="w-full lg:max-w-xl mx-auto lg:ml-auto">
            <TrackingHub />
          </div>
        </div>
      </div>

      {/* ===== CSS Keyframes ===== */}
      <style jsx>{`
        @keyframes dot-progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
}
