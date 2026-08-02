import TrackingHub from "./TrackingHub";

export default function HeroSection() {
  return (
    <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1494412519320-aa3da60edcc4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Container Port" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-brand-navy/85 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent opacity-90" />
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
            <p className="text-lg sm:text-xl text-brand-gray/20 text-white/80 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Portal informasi resmi dan pelacakan status operasional PT Primamas Segara Unggul. Optimalkan efisiensi rantai pasok Anda dengan sistem yang transparan dan andal.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="#fasilitas" className="px-8 py-3.5 bg-brand-orange hover:bg-brand-orange/90 text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-brand-orange/30 w-full sm:w-auto text-center">
                Lihat Fasilitas Kami
              </a>
              <a href="#kontak" className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-semibold transition-all backdrop-blur-sm w-full sm:w-auto text-center">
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
