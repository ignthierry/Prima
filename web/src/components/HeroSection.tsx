"use client";
import { useState, useEffect } from "react";
import TrackingHub from "./TrackingHub";

const bannerImages = [
  "/images/banner/banner-1.webp",
  "/images/banner/banner-2.webp",
  "/images/banner/banner-3.webp",
  "/images/banner/banner-4.webp",
  "/images/banner/banner-5.webp",
  "/images/banner/banner-6.webp",
  "/images/banner/banner-7.webp",
];

export default function HeroSection() {
  const [currentBanner, setCurrentBanner] = useState(0);

  // Auto-slide banner setiap 5 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % bannerImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
      {/* ===== Animated Slideshow Background ===== */}
      <div className="absolute inset-0 z-0">
        {bannerImages.map((img, i) => (
          <div
            key={img}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
              i === currentBanner ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img}
              alt={`Primamas Banner ${i + 1}`}
              className="w-full h-full object-cover object-center scale-105"
              style={{
                animation: i === currentBanner ? "slow-zoom 8s ease-out forwards" : "none",
              }}
            />
          </div>
        ))}

        {/* Overlay navy */}
        <div className="absolute inset-0 bg-brand-navy/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent opacity-90" />
      </div>

      {/* Banner indicator dots */}
      <div className="absolute bottom-24 lg:bottom-32 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {bannerImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentBanner(i)}
            aria-label={`Banner ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === currentBanner
                ? "w-8 bg-brand-orange"
                : "w-1.5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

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
              <a href="/about" className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-semibold transition-all backdrop-blur-sm w-full sm:w-auto text-center">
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
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.08); }
        }
      `}</style>
    </section>
  );
}
