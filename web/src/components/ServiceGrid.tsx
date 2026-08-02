export default function ServiceGrid() {
  const services = [
    {
      title: "Depo Kalianak 55A",
      description: "Fasilitas seluas 60,000m² dengan 5 unit side loaders (8-high stacking). Dilengkapi pengamanan 24 jam dan terintegrasi sistem manajemen depo terkini.",
      icon: (
        <svg className="w-8 h-8 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    {
      title: "Depo Kalianak 108i",
      description: "Ekspansi fasilitas 21,000m² dengan 2 unit reach stackers (45T capacity) untuk mengakomodasi peningkatan volume operasional peti kemas Anda.",
      icon: (
        <svg className="w-8 h-8 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      )
    },
    {
      title: "TPP & TPS PLP",
      description: "Layanan Tempat Penimbunan Sementara terpercaya dengan sistem Customs Clearance terintegrasi. Memastikan kelancaran arus barang impor/ekspor.",
      icon: (
        <svg className="w-8 h-8 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "LCL Manifest & Hoarding",
      description: "Gudang konsolidasi modern untuk manajemen Less than Container Load (LCL). Aman, efisien, dan dilengkapi sistem pelacakan komprehensif.",
      icon: (
        <svg className="w-8 h-8 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    }
  ];

  return (
    <section id="fasilitas" className="py-24 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-orange font-semibold tracking-wider text-sm uppercase mb-3">Layanan Utama</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-brand-navy tracking-tight mb-4">
            Infrastruktur Logistik Kelas Dunia
          </h3>
          <p className="text-brand-gray text-lg">
            Kami menyediakan ekosistem terintegrasi untuk memastikan pergerakan kontainer dan barang Anda lebih efisien, aman, dan dapat dilacak kapan saja.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white rounded-xl p-8 border border-brand-gray/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-14 h-14 bg-brand-bg rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-orange/10 transition-colors">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-brand-navy mb-3">{service.title}</h4>
              <p className="text-brand-gray leading-relaxed text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
