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

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((i: number) => {
    setCurrent(((i % bannerImages.length) + bannerImages.length) % bannerImages.length);
  }, []);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  // Auto-slide setiap 5 detik (pause saat hover)
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % bannerImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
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
              {/* Caption per slide */}
              <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 hidden md:block">
                <p className="text-white font-extrabold text-2xl tracking-tight drop-shadow-lg">
                  {banner.caption}
                </p>
                <p className="text-brand-orange font-semibold text-sm mt-1 drop-shadow">
                  {banner.sub}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Overlay navy */}
        <div className="absolute inset-0 bg-brand-navy/75 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent opacity-90" />
      </div>

      {/* ===== Nav Arrows ===== */}
      <button
        onClick={prev}
        aria-label="Banner sebelumnya"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-brand-orange border border-white/20 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        aria-label="Banner berikutnya"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-brand-orange border border-white/20 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* ===== Indicator Dots ===== */}
      <div className="absolute bottom-24 lg:bottom-32 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {bannerImages.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Banner ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === current ? "w-8 bg-brand-orange" : "w-1.5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      {/* ===== Content ===== */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold tracking-wide mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-brand-orange mr-2 animate-pulse"></span>
              ISO 9001-28000 Certified Partner
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Layanan Logistik & <br className="hidden sm:block"/>
              <span className="text-brand-orange">Depo Kontainer</span> Terintegrasi.
            </h1>
            <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Portal informasi resmi dan pelacakan status operasional PT Primamas Segara Unggul. Optimalkan efisiensi rantai pasok Anda dengan sistem yang transparan dan andal.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="#fasilitas" className="px-8 py-3.5 bg-brand-orange hover:bg-brand-orange/90 text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-brand-orange/30 w-full sm:w-auto text-center">
                Lihat Fasilitas Kami
              </a>
              <a href="/contact" className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-semibold transition-all backdrop-blur-sm w-full sm:w-auto text-center">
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
    </section>
  );
}
