export default function Footer() {
  return (
    <footer className="bg-brand-navy pt-16 pb-8 border-t border-brand-gray/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-1">
            <img
              src="/images/logo-header.png"
              alt="PT Primamas Segara Unggul"
              className="h-10 w-auto object-contain mb-4"
            />
            <p className="text-brand-gray text-sm leading-relaxed mb-6">
              Layanan logistik dan depo kontainer terintegrasi berstandar internasional, mendukung kelancaran rantai pasok Anda di Indonesia.
            </p>
            <div className="flex space-x-4">
              <span className="bg-white/5 px-2 py-1 rounded text-xs text-brand-gray font-semibold">ISO 9001</span>
              <span className="bg-white/5 px-2 py-1 rounded text-xs text-brand-gray font-semibold">ISO 14001</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Perusahaan</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-brand-gray hover:text-brand-orange text-sm transition-colors">Tentang Kami</a></li>
              <li><a href="#" className="text-brand-gray hover:text-brand-orange text-sm transition-colors">Layanan Utama</a></li>
              <li><a href="#" className="text-brand-gray hover:text-brand-orange text-sm transition-colors">Fasilitas Depo</a></li>
              <li><a href="#" className="text-brand-gray hover:text-brand-orange text-sm transition-colors">Berita & Pengumuman</a></li>
            </ul>
          </div>

          {/* Operational Contacts */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Kontak Operasional</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-white text-sm font-medium mb-1">Helpdesk TPP</p>
                <p className="text-brand-gray text-sm mb-1">+62 31 7484416</p>
                <a href="mailto:helpdesktpp@primamas.com" className="text-brand-orange text-sm hover:underline">helpdesktpp@primamas.com</a>
              </div>
              <div>
                <p className="text-white text-sm font-medium mb-1">Kantor Pusat (Hunting)</p>
                <p className="text-brand-gray text-sm mb-1">+62 31 7495119 - 21</p>
                <a href="mailto:cs@primamas.com" className="text-brand-orange text-sm hover:underline">cs@primamas.com</a>
              </div>
              <div>
                <p className="text-white text-sm font-medium mb-1">Depo 108 Direct</p>
                <p className="text-brand-gray text-sm mb-1">+62 31 33600990 / 991</p>
              </div>
              <div>
                <p className="text-white text-sm font-medium mb-1">LCL & PJT Inquiries</p>
                <a href="mailto:noefah@primamas.com" className="text-brand-orange text-sm hover:underline block mb-1">noefah@primamas.com</a>
                <a href="mailto:jayanti@primamas.com" className="text-brand-orange text-sm hover:underline block">jayanti@primamas.com</a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-gray/20 flex flex-col md:flex-row justify-between items-center">
          <p className="text-brand-gray text-xs mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} PT Primamas Segara Unggul. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-brand-gray hover:text-white text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-brand-gray hover:text-white text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
