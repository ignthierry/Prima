"use client";

interface Partner {
  name: string;
  logo: string;
}

const partners: Partner[] = [
  { name: "Maersk", logo: "/images/partner/MSK.webp" },
  { name: "Hapag-Lloyd Container", logo: "/images/partner/hlc.webp" },
  { name: "Sinokor", logo: "/images/partner/SIN.webp" },
  { name: "Hyundai Merchant Marine", logo: "/images/partner/HMM.webp" },
  { name: "Inter Mitra Transindo", logo: "/images/partner/IMT.png" },
  { name: "Asia Pacific Logistics", logo: "/images/partner/APL.jpg" },
  { name: "Legend Shipping", logo: "/images/partner/LEG.png" },
  { name: "Hagajaya", logo: "/images/partner/HGJ.png" },
];

export default function PartnersCarousel() {
  // Duplicate list for seamless infinite scroll
  const doubled = [...partners, ...partners];

  return (
    <section className="py-16 bg-white border-y border-brand-gray/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <p className="text-brand-orange font-semibold tracking-[0.2em] text-xs uppercase mb-2">
          Trusted by Global Shipping Lines
        </p>
        <h2 className="text-3xl lg:text-4xl font-extrabold text-brand-navy tracking-tight mb-4">
          Partner Lini Pelayaran &amp; Logistik
        </h2>
        <p className="text-brand-gray max-w-2xl mx-auto">
          Bekerja sama dengan operator pelayaran dan mitra logistik terkemuka
          untuk memberikan layanan terbaik.
        </p>
      </div>

      {/* ===== Infinite Marquee (kanan → kiri) ===== */}
      <div className="relative marquee-mask">
        <div className="marquee-track flex items-center gap-6 sm:gap-10 w-max">
          {doubled.map((partner, i) => (
            <div
              key={i}
              className="group bg-brand-bg hover:bg-white border border-brand-gray/10 hover:border-brand-orange/40 rounded-2xl px-8 sm:px-12 py-6 sm:py-8 flex items-center justify-center h-28 sm:h-32 transition-all duration-300 shrink-0"
              title={partner.name}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-h-16 sm:max-h-20 max-w-[160px] sm:max-w-[200px] object-contain opacity-70 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
