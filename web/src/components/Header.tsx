export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-brand-navy shadow-sm">
      {/* Main Nav */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <img
              src="/images/logo-header.png"
              alt="PT Primamas Segara Unggul"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-white hover:text-brand-orange transition-colors text-sm font-medium">Beranda</a>
            <a href="/about" className="text-white/80 hover:text-white transition-colors text-sm font-medium">Tentang Kami</a>
            <a href="/services" className="text-white/80 hover:text-white transition-colors text-sm font-medium">Layanan</a>
            <a href="/services#facilities" className="text-white/80 hover:text-white transition-colors text-sm font-medium">Fasilitas</a>
            <a href="/contact" className="text-white/80 hover:text-white transition-colors text-sm font-medium">Kontak</a>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="hidden md:inline-flex items-center justify-center px-4 py-2 border border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white transition-colors text-sm font-medium rounded-full">
              Portal Login
            </a>
            <a href="#" className="inline-flex items-center justify-center px-4 py-2 bg-brand-orange hover:bg-brand-orange/90 text-white transition-colors text-sm font-medium rounded-full">
              Informasi Kontak
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
