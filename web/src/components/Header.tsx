export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-brand-navy shadow-sm">
      {/* Top Bar - Emergency & Info */}
      <div className="bg-brand-gray/10 text-white border-b border-brand-orange/20 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-xs sm:text-sm">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <span className="w-2 h-2 rounded-full bg-status-success mr-2"></span>
              Mon - Fri, 08:00 - 24:00
            </span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">Helpdesk TPP: +62 31 7484416</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] sm:text-xs font-semibold tracking-wider">ISO 9001</span>
            <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] sm:text-xs font-semibold tracking-wider">ISO 28000</span>
          </div>
        </div>
      </div>
      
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
