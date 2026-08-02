export default function PartnersCarousel() {
  const partners = [
    { name: "Maersk", logo: "M" },
    { name: "Hapag-Lloyd", logo: "HL" },
    { name: "Sinokor", logo: "S" },
    { name: "HMM", logo: "HMM" },
    { name: "CMA CGM", logo: "CMA" },
  ];

  return (
    <section className="py-12 bg-white border-y border-brand-gray/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-semibold text-brand-gray mb-8 uppercase tracking-widest">
          Dipercaya oleh Lini Pelayaran Global
        </p>
        
        {/* Simple flex container for demo purposes instead of complex animated carousel */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {partners.map((partner, idx) => (
            <div key={idx} className="flex items-center justify-center w-32 h-12">
              {/* Replace with actual logos later */}
              <span className="text-2xl font-extrabold text-brand-navy tracking-tighter">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
