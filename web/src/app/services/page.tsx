import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Layanan & Fasilitas - PT Primamas Segara Unggul",
  description:
    "Layanan perbaikan kontainer, survey, cleaning, reefer container, TPP/TPS custom hoarding, PJT & hoarding warehouse di Surabaya.",
};

const repairServices = [
  {
    title: "Repair",
    desc: "Perawatan dan perbaikan kontainer yang efektif. Tim kami memastikan kondisi terbaik kontainer untuk keamanan muatan. Menggunakan certified parts dan memahami standar terbaru.",
    img: "/images/services/repair1.jpg",
    items: [
      "Straighten Front Panel & Side Panel Dent",
      "Straighten Crossmember & Door Sill",
      "Straighten Door Header & Roof Panel",
    ],
  },
  {
    title: "Survey & Cleaning",
    desc: "Inspeksi menyeluruh dan pembersihan kontainer sesuai standar internasional sebelum kontainer digunakan kembali.",
    img: "/images/services/repair2.jpg",
  },
  {
    title: "Web Access",
    desc: "Akses portal online untuk memantau status kontainer, riwayat perawatan, dan pergerakan barang secara real-time.",
    img: "/images/services/repair3.jpg",
  },
  {
    title: "Refrigerated Containers",
    desc: "Layanan kontainer berpendingin (reefer) dengan 88 plug points untuk menjaga suhu muatan tetap optimal.",
    img: "/images/services/repair4.jpg",
  },
];

const facilities = [
  {
    title: "TPP / TPS Container Yard",
    desc: "PT. Primamas Segara Unggul dipercaya Direktorat Jenderal Bea Cukai Surabaya sebagai tempat penimbunan sementara (customs temporary hoarding). Dengan sistem terkomputerisasi dan tim profesional TPPS, setiap pergerakan kontainer masuk dan keluar depo dapat dipantau secara akurat online.",
    img: "/images/services/TPP1.jpg",
    stats: [
      { label: "Top Loader", value: "1 unit" },
      { label: "Reach Stacker", value: "50 ton" },
      { label: "Area", value: "15.000 m²" },
      { label: "Genset", value: "3 × 250 KVA" },
      { label: "Reefer Plug", value: "88 unit" },
    ],
  },
  {
    title: "Container Flow",
    desc: "Alur kontainer yang efisien dari gate-in hingga gate-out dengan sistem pelacakan yang akurat untuk memastikan tidak ada keterlambatan operasional.",
    img: "/images/services/TPP2.jpg",
  },
  {
    title: "PJT & Hoarding Warehouse",
    desc: "Gudang konsolidasi modern untuk manajemen Less than Container Load (LCL) dan hoarding warehouse yang aman dan efisien.",
    img: "/images/services/repair5.jpg",
  },
  {
    title: "Custom Hoarding (TPP / TPS)",
    desc: "Kami berkolaborasi dengan Direktorat Jenderal Bea Cukai Surabaya untuk memantau setiap pergerakan barang pelanggan. Menyediakan fasilitas khusus untuk mendukung kinerja petugas Bea Cukai — dapat memeriksa 3 kontainer sekaligus.",
    img: "/images/services/TPP3.jpg",
    stats: [
      { label: "Dipercaya Bea Cukai", value: "Hoarding Yard" },
      { label: "Kontainer per Pemeriksaan", value: "3 unit" },
      { label: "Liner Partner", value: "5 big liners" },
    ],
  },
];

const linerPartners = [
  "MAERSK",
  "APL",
  "CMA CGM",
  "ZIM Line / SETH Shipping",
  "OOCL",
];

export default function ServicesPage() {
  return (
    <div className="bg-brand-bg min-h-screen">
      {/* ===== Hero ===== */}
      <section className="relative bg-brand-navy text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]">
          <div className="w-full h-full" style={{ backgroundImage: "radial-gradient(circle at 80% 20%, #FF6B00 0, transparent 30%), radial-gradient(circle at 20% 80%, #FF6B00 0, transparent 25%)" }} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-orange to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
          <p className="text-brand-orange font-semibold tracking-[0.2em] text-xs uppercase mb-4">
            Services &amp; Facilities
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            Layanan &amp;{" "}
            <span className="text-brand-orange">Fasilitas</span>
          </h1>
          <p className="text-brand-gray text-lg max-w-2xl mx-auto leading-relaxed">
            Solusi logistik terintegrasi: perbaikan kontainer, custom hoarding,
            dan fasilitas depo berstandar internasional.
          </p>
        </div>
      </section>

      {/* ===== Quick Nav ===== */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur border-b border-brand-gray/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center gap-2 sm:gap-4 py-3 overflow-x-auto scrollbar-hide">
          <a href="#services" className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold bg-brand-orange text-white">Layanan</a>
          <a href="#facilities" className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold text-brand-navy hover:bg-brand-bg transition-colors">Fasilitas</a>
          <a href="#liners" className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold text-brand-navy hover:bg-brand-bg transition-colors">Partner Liners</a>
        </div>
      </div>

      {/* ===== Our Services ===== */}
      <section id="services" className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-brand-orange font-semibold tracking-[0.2em] text-xs uppercase mb-3">
              Our Services
            </p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-brand-navy tracking-tight mb-4">
              Layanan Utama Kami
            </h2>
            <p className="text-brand-gray text-lg">
              Perawatan yang efektif sangat penting bagi pemilik kontainer. Kami
              memastikan kondisi terbaik peralatan Anda demi keamanan muatan.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {repairServices.map((service, i) => (
              <div
                key={i}
                className="group bg-white rounded-2xl overflow-hidden border border-brand-gray/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 bg-brand-orange text-white text-xs font-bold rounded-full">
                      Layanan {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="text-xl font-bold text-brand-navy mb-3">{service.title}</h3>
                  <p className="text-brand-gray text-sm leading-relaxed mb-4">{service.desc}</p>
                  {service.items && (
                    <ul className="space-y-2">
                      {service.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-brand-gray">
                          <svg className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Facilities ===== */}
      <section id="facilities" className="py-20 bg-white border-y border-brand-gray/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-brand-orange font-semibold tracking-[0.2em] text-xs uppercase mb-3">
              Our Facilities
            </p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-brand-navy tracking-tight mb-4">
              Fasilitas Depo Kami
            </h2>
            <p className="text-brand-gray text-lg">
              Infrastruktur modern yang mendukung seluruh operasional logistik
              Anda di Surabaya.
            </p>
          </div>

          <div className="space-y-8">
            {facilities.map((fac, i) => (
              <div
                key={i}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative">
                  <div className={`absolute -inset-3 ${i % 2 === 1 ? "bg-brand-orange/5 -rotate-2" : "bg-brand-orange/5 rotate-2"} rounded-3xl`} />
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-brand-gray/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={fac.img}
                      alt={fac.title}
                      className="w-full h-[280px] sm:h-[320px] object-cover"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-brand-navy mb-4">{fac.title}</h3>
                  <p className="text-brand-gray leading-relaxed mb-6">{fac.desc}</p>
                  {fac.stats && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {fac.stats.map((stat, j) => (
                        <div key={j} className="bg-brand-bg rounded-xl p-4 border border-brand-gray/10">
                          <p className="text-lg font-extrabold text-brand-navy">{stat.value}</p>
                          <p className="text-xs text-brand-gray mt-0.5">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Liner Partners ===== */}
      <section id="liners" className="py-20 lg:py-24 bg-brand-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]">
          <div className="w-full h-full" style={{ backgroundImage: "radial-gradient(circle at 30% 30%, #FF6B00 0, transparent 35%)" }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-orange font-semibold tracking-[0.2em] text-xs uppercase mb-3">
            Trusted by 5 Big Liners
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-4">
            Partner Lini Pelayaran
          </h2>
          <p className="text-brand-gray max-w-2xl mx-auto mb-12">
            Dipercaya dan ditunjuk oleh 5 lini pelayaran besar sebagai operator
            tunggal untuk kontainer yang harus dikirim ke TPP.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {linerPartners.map((liner, i) => (
              <div
                key={i}
                className="px-6 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-brand-orange/50 hover:bg-white/10 transition-all duration-300"
              >
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
                  {liner}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-brand-orange text-white p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 0, transparent 30%)" }} />
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-3 relative">
              Butuh Bantuan Operasional?
            </h2>
            <p className="text-white/90 max-w-xl mx-auto mb-8 relative">
              Tim kami siap membantu 24 jam. Hubungi helpdesk TPP atau kantor
              pusat kami untuk informasi lebih lanjut.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 relative">
              <a
                href="tel:+62317484116"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-brand-orange font-bold rounded-xl hover:bg-white/90 transition-colors shadow-lg"
              >
                📞 +62 31 7484416 (TPP)
              </a>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-8 py-4 bg-brand-navy/10 border-2 border-white/30 text-white font-bold rounded-xl hover:bg-brand-navy/20 transition-colors"
              >
                Tentang Kami
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
