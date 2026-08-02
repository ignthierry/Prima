"use client";
import { useState, useEffect } from "react";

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
  const [currentPage, setCurrentPage] = useState(0);

  // Paging: desktop 4 logo/page, mobile 2 logo/page
  const perPageDesktop = 4;
  const perPageMobile = 2;
  const [perPage, setPerPage] = useState(perPageDesktop);

  useEffect(() => {
    const handleResize = () => {
      setPerPage(window.innerWidth < 768 ? perPageMobile : perPageDesktop);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalPages = Math.ceil(partners.length / perPage);
  const currentPageSafe = Math.min(currentPage, Math.max(totalPages - 1, 0));

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % Math.max(totalPages, 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [totalPages]);

  useEffect(() => {
    if (currentPageSafe !== currentPage) setCurrentPage(currentPageSafe);
  }, [currentPageSafe, currentPage]);

  const visible = partners.slice(
    currentPageSafe * perPage,
    (currentPageSafe + 1) * perPage
  );

  return (
    <section className="py-16 bg-white border-y border-brand-gray/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-brand-orange font-semibold tracking-[0.2em] text-xs uppercase mb-2">
          Trusted by Global Shipping Lines
        </p>
        <h2 className="text-3xl lg:text-4xl font-extrabold text-brand-navy tracking-tight mb-4">
          Partner Lini Pelayaran &amp; Logistik
        </h2>
        <p className="text-brand-gray max-w-2xl mx-auto mb-10">
          Bekerja sama dengan operator pelayaran dan mitra logistik terkemuka
          untuk memberikan layanan terbaik.
        </p>

        {/* Carousel Viewport */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentPageSafe * 100}%)` }}
            >
              {Array.from({ length: totalPages }).map((_, pageIdx) => (
                <div key={pageIdx} className="w-full shrink-0 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 px-1">
                  {partners
                    .slice(pageIdx * perPage, (pageIdx + 1) * perPage)
                    .map((partner, i) => (
                      <div
                        key={i}
                        className="group bg-brand-bg hover:bg-white border border-brand-gray/10 hover:border-brand-orange/30 rounded-xl p-5 sm:p-6 flex items-center justify-center h-24 sm:h-28 transition-all duration-300"
                        title={partner.name}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={partner.logo}
                          alt={partner.name}
                          className="max-h-14 sm:max-h-16 max-w-full object-contain opacity-70 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-300"
                        />
                      </div>
                    ))}
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === currentPageSafe ? "w-6 bg-brand-orange" : "w-2 bg-brand-gray/30 hover:bg-brand-gray/50"
                  }`}
                  aria-label={`Halaman ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
