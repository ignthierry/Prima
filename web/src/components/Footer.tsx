export default function Footer() {
  return (
    <footer className="bg-brand-navy pt-16 pb-8 border-t border-brand-gray/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Col */}
          <div className="col-span-1">
            <img
              src="/images/logo-header.png"
              alt="PT Primamas Segara Unggul"
              className="h-10 w-auto object-contain mb-4"
            />
            <p className="text-brand-gray text-sm leading-relaxed mb-6">
              Layanan logistik dan depo kontainer terintegrasi berstandar
              internasional, mendukung kelancaran rantai pasok Anda di
              Indonesia.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-white/5 px-2 py-1 rounded text-xs text-brand-gray font-semibold">ISO 9001</span>
              <span className="bg-white/5 px-2 py-1 rounded text-xs text-brand-gray font-semibold">ISO 14001</span>
              <span className="bg-white/5 px-2 py-1 rounded text-xs text-brand-gray font-semibold">ISO 45001</span>
              <span className="bg-white/5 px-2 py-1 rounded text-xs text-brand-gray font-semibold">ISO 28000</span>
            </div>
          </div>

          {/* Perusahaan */}
          <div className="col-span-1">
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Perusahaan</h3>
            <ul className="space-y-3">
              <li>
                <a href="/about" className="text-brand-gray hover:text-brand-orange text-sm transition-colors">Tentang Kami</a>
              </li>
              <li>
                <a href="/services" className="text-brand-gray hover:text-brand-orange text-sm transition-colors">Layanan Utama</a>
              </li>
              <li>
                <a href="/services#facilities" className="text-brand-gray hover:text-brand-orange text-sm transition-colors">Fasilitas Depo</a>
              </li>
              <li>
                <a href="/" className="text-brand-gray hover:text-brand-orange text-sm transition-colors">Beranda</a>
              </li>
            </ul>
          </div>

          {/* Kontak Operasional */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Kontak Operasional</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Kantor Pusat */}
              <div>
                <p className="text-white text-sm font-medium mb-1">Kantor Pusat (Depo 55)</p>
                <p className="text-brand-gray text-sm mb-1">
                  <a
                    href="https://goo.gl/maps/nL9TAK75RdZeVt6n7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand-orange transition-colors"
                  >
                    JL. Kalianak Barat, No. 55 A-BLK, Kalianak, Kec. Asem Rowo, Kota SBY, Jawa Timur 60183
                  </a>
                </p>
                <p className="text-brand-gray text-sm mb-1">Phone (Office): +62 31 7495119 - 21 (hunting)</p>
                <p className="text-brand-gray text-sm">Phone (TPP): +62 31 7484416</p>
              </div>

              {/* Depo 108 */}
              <div>
                <p className="text-white text-sm font-medium mb-1">Depo 108</p>
                <p className="text-brand-gray text-sm mb-1">
                  <a
                    href="https://maps.app.goo.gl/DKvR37UZnpb73itM7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand-orange transition-colors"
                  >
                    Jl. Kalianak 108i, Surabaya - Jawa Timur
                  </a>
                </p>
                <p className="text-brand-gray text-sm">Phone: +62 31 33600990 / +62 31 33600991</p>
              </div>

              {/* Email */}
              <div>
                <p className="text-white text-sm font-medium mb-1">Email</p>
                <div className="space-y-1.5">
                  <div>
                    <a href="mailto:cs@primamas.com" className="text-brand-orange text-sm hover:underline block">
                      cs@primamas.com
                    </a>
                    <span className="text-brand-gray text-xs">(Empty depot, reefer, export &amp; import)</span>
                  </div>
                  <div>
                    <a href="mailto:helpdesktpp@primamas.com" className="text-brand-orange text-sm hover:underline block">
                      helpdesktpp@primamas.com
                    </a>
                    <span className="text-brand-gray text-xs">(TPP &amp; TPS PLP)</span>
                  </div>
                  <div>
                    <a href="mailto:noefah@primamas.com" className="text-brand-orange text-sm hover:underline block">
                      noefah@primamas.com
                    </a>
                    <a href="mailto:jayanti@primamas.com" className="text-brand-orange text-sm hover:underline block">
                      jayanti@primamas.com
                    </a>
                    <span className="text-brand-gray text-xs">(Hoarding Warehouse, LCL &amp; PJT)</span>
                  </div>
                </div>
              </div>

              {/* Jam Kerja */}
              <div>
                <p className="text-white text-sm font-medium mb-1">Working Hours</p>
                <p className="text-brand-gray text-sm">Monday - Friday: 08:00 – 24:00 WIB</p>
                <p className="text-brand-gray text-sm mb-2">Saturday: 08:00 – 16:00 WIB</p>
                <p className="text-brand-gray text-xs italic">* Kami juga tersedia atas permintaan di luar jam kerja.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-brand-gray/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-gray text-xs">
            &copy; {new Date().getFullYear()} PT Primamas Segara Unggul. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <a href="/login" className="text-brand-gray hover:text-white text-xs transition-colors">Login</a>
            <a href="/#kontak" className="text-brand-gray hover:text-white text-xs transition-colors">Contact Us</a>
            <a href="/" className="text-brand-gray hover:text-white text-xs transition-colors">Site Map</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
