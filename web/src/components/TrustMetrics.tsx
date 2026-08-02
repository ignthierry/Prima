export default function TrustMetrics() {
  const metrics = [
    { value: "81,000 m²", label: "Total Area Depo" },
    { value: "24/7", label: "Dukungan Operasional" },
    { value: "ISO Certified", label: "9001, 14001, 28000" },
    { value: "Terintegrasi", label: "Sistem Manajemen TPS/TPP" },
  ];

  return (
    <section className="bg-white border-b border-brand-gray/10 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-brand-gray/10 shadow-sm rounded-lg overflow-hidden bg-white -mt-10 md:-mt-16 relative">
          {metrics.map((metric, idx) => (
            <div key={idx} className="p-6 sm:p-8 text-center flex flex-col justify-center bg-white hover:bg-brand-bg transition-colors">
              <p className="text-2xl sm:text-3xl font-extrabold text-brand-navy mb-1 tracking-tight">{metric.value}</p>
              <p className="text-sm font-medium text-brand-gray">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
