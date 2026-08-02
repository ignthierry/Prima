import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hubungi Kami - PT Primamas Segara Unggul",
  description:
    "Kontak operasional PT Primamas Segara Unggul: kantor pusat Depo 55, Depo 108, helpdesk TPP, email per departemen, dan peta lokasi.",
};

const maps = {
  depo55:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3958.040649952388!2d112.7010755!3d-7.236203499999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fed7daa09ba3%3A0x9869a5848cbb334c!2sPT%20Primamas%20Segara%20Unggul!5e0!3m2!1sid!2sid!4v1672879725355!5m2!1sid!2sid",
  depo108:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9413.965776604495!2d112.69348096092291!3d-7.2311411966820955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7ff007a47d2eb%3A0xf201abace9550aff!2sPT%20PRIMAMAS%20SEGARA%20UNGGUL%202!5e0!3m2!1sen!2sid!4v1718668308614!5m2!1sen!2sid",
};

const emailGroups = [
  {
    email: "cs@primamas.com",
    note: "Empty depot, reefer, export & import",
  },
  {
    email: "helpdesktpp@primamas.com",
    note: "TPP & TPS PLP",
  },
  {
    emails: ["noefah@primamas.com", "jayanti@primamas.com"],
    note: "Hoarding Warehouse, LCL & PJT",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-brand-bg min-h-screen">
      {/* ===== Hero ===== */}
      <section className="relative bg-brand-navy text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]">
          <div className="w-full h-full" style={{ backgroundImage: "radial-gradient(circle at 80% 20%, #FF6B00 0, transparent 30%), radial-gradient(circle at 20% 80%, #FF6B00 0, transparent 25%)" }} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-orange to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 text-center">
          <p className="text-brand-orange font-semibold tracking-[0.2em] text-xs uppercase mb-4">
            Contact Us
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            Hubungi <span className="text-brand-orange">Kami</span>
          </h1>
          <p className="text-brand-gray text-lg max-w-2xl mx-auto leading-relaxed">
            PT. Primamas Segara Unggul — Container Depot, Maintenance &amp;
            Repair, Warehouse, Trans dan TPP.
          </p>
        </div>
      </section>

      {/* ===== Contact Cards ===== */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 pb-4">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Depo 55 */}
          <div className="bg-white rounded-2xl shadow-xl border border-brand-gray/10 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-brand-navy">Kantor Pusat (Depo 55)</h2>
                <p className="text-xs text-brand-gray">Container Depot, M&amp;R, Warehouse, Trans &amp; TPP</p>
              </div>
            </div>
            <div className="space-y-4 text-sm">
              <p className="text-brand-gray leading-relaxed">
                JL. Kalianak Barat, No. 55 A-BLK, Kalianak, Kec. Asem Rowo,
                Kota SBY, Jawa Timur 60183
              </p>
              <div className="space-y-1.5">
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-brand-navy font-medium">Phone (Office):</span>
                  <a href="tel:+62317495119" className="text-brand-gray hover:text-brand-orange transition-colors">+62 31 7495119 - 21 (hunting)</a>
                </p>
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-brand-navy font-medium">Phone (TPP):</span>
                  <a href="tel:+62317484416" className="text-brand-gray hover:text-brand-orange transition-colors">+62 31 7484416</a>
                </p>
              </div>
            </div>
            <a
              href="https://goo.gl/maps/nL9TAK75RdZeVt6n7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-lg text-xs font-semibold border border-brand-orange/40 text-brand-orange hover:bg-brand-orange hover:text-white transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Buka di Google Maps
            </a>
          </div>

          {/* Depo 108 */}
          <div className="bg-white rounded-2xl shadow-xl border border-brand-gray/10 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-brand-navy">Depo 108</h2>
                <p className="text-xs text-brand-gray">Depo kedua — ekspansi fasilitas</p>
              </div>
            </div>
            <div className="space-y-4 text-sm">
              <p className="text-brand-gray leading-relaxed">
                Jl. Kalianak 108i, Surabaya - Jawa Timur
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-4 h-4 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-brand-navy font-medium">Phone:</span>
                <a href="tel:+623133600990" className="text-brand-gray hover:text-brand-orange transition-colors">+62 31 33600990 / +62 31 33600991</a>
              </p>
            </div>
            <a
              href="https://maps.app.goo.gl/DKvR37UZnpb73itM7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-lg text-xs font-semibold border border-brand-orange/40 text-brand-orange hover:bg-brand-orange hover:text-white transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Buka di Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* ===== Email & Working Hours ===== */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Email */}
            <div className="bg-white rounded-2xl border border-brand-gray/10 shadow-sm p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-brand-navy">Email Per Departemen</h2>
              </div>
              <div className="space-y-4">
                {emailGroups.map((group, i) => (
                  <div key={i} className="p-4 rounded-xl bg-brand-bg border border-brand-gray/10">
                    <div className="space-y-1">
                      {group.emails ? (
                        group.emails.map((email) => (
                          <a key={email} href={`mailto:${email}`} className="text-brand-orange font-medium text-sm hover:underline block">
                            {email}
                          </a>
                        ))
                      ) : (
                        <a href={`mailto:${group.email}`} className="text-brand-orange font-medium text-sm hover:underline block">
                          {group.email}
                        </a>
                      )}
                      <p className="text-xs text-brand-gray">{group.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Working Hours */}
            <div className="bg-brand-navy text-white rounded-2xl shadow-xl p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute inset-0 opacity-[0.06]">
                <div className="w-full h-full" style={{ backgroundImage: "radial-gradient(circle at 80% 20%, #FF6B00 0, transparent 30%)" }} />
              </div>
              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-brand-orange/20 text-brand-orange flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold">Working Hours</h2>
                </div>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-sm font-semibold mb-1">Monday - Friday</p>
                    <p className="text-brand-gray text-sm">08:00 – 24:00 WIB</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-sm font-semibold mb-1">Saturday</p>
                    <p className="text-brand-gray text-sm">08:00 – 16:00 WIB</p>
                  </div>
                  <p className="text-brand-gray text-xs italic">
                    * Kami juga tersedia atas permintaan di luar jam kerja.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Maps ===== */}
      <section className="pb-16 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-brand-orange font-semibold tracking-[0.2em] text-xs uppercase mb-3">
              Lokasi Kami
            </p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-brand-navy tracking-tight">
              Peta Lokasi
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="rounded-2xl overflow-hidden border border-brand-gray/10 shadow-lg">
              <div className="bg-brand-navy text-white px-5 py-3 flex items-center justify-between">
                <p className="text-sm font-semibold">📍 Kantor Pusat (Depo 55)</p>
                <span className="text-[10px] bg-brand-orange/20 text-brand-orange px-2 py-0.5 rounded-full font-bold">KALIANAK BARAT 55A</span>
              </div>
              <iframe
                src={maps.depo55}
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Peta Depo 55 PT Primamas Segara Unggul"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-brand-gray/10 shadow-lg">
              <div className="bg-brand-navy text-white px-5 py-3 flex items-center justify-between">
                <p className="text-sm font-semibold">📍 Depo 108</p>
                <span className="text-[10px] bg-brand-orange/20 text-brand-orange px-2 py-0.5 rounded-full font-bold">KALIANAK 108i</span>
              </div>
              <iframe
                src={maps.depo108}
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Peta Depo 108 PT Primamas Segara Unggul"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
