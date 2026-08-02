import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tentang Kami - PT Primamas Segara Unggul",
  description:
    "Profil perusahaan PT Primamas Segara Unggul: 30+ tahun pengalaman, depo kontainer terpercaya di Surabaya dengan sertifikasi ISO 9001, 14001, 45001, dan 28000.",
};

const certifications = [
  { code: "ISO 9001", title: "Quality Management", file: "/images/about/9001.jpg" },
  { code: "ISO 14001", title: "Environmental Management", file: "/images/about/14001.jpg" },
  { code: "ISO 45001", title: "Occupational Health & Safety", file: "/images/about/45001.jpg" },
  { code: "ISO 28000", title: "Supply Chain Security", file: "/images/about/28000.jpg" },
];

const facts = [
  { icon: "🏆", value: "1 of 3", label: "Depo yang dipercaya Bea Cukai sebagai Hoarding Yard" },
  { icon: "📦", value: "20%", label: "Kontribusi volume kontainer yang beredar di Surabaya" },
  { icon: "📍", value: "7 KM", label: "Dari Surabaya International Port (Tanjung Perak)" },
  { icon: "🕐", value: "24/7", label: "Layanan operasional dengan sistem terkomputerisasi" },
];

export default function AboutPage() {
  return (
    <div className="bg-brand-bg min-h-screen">
      {/* ===== Hero Banner ===== */}
      <section className="relative bg-brand-navy text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]">
          <div className="w-full h-full" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #FF6B00 0, transparent 30%), radial-gradient(circle at 80% 20%, #FF6B00 0, transparent 25%)" }} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-orange to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
          <p className="text-brand-orange font-semibold tracking-[0.2em] text-xs uppercase mb-4">
            Company Profile
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            Tentang{" "}
            <span className="text-brand-orange">Kami</span>
          </h1>
          <p className="text-brand-gray text-lg max-w-2xl mx-auto leading-relaxed">
            Lebih dari 30 tahun pengalaman melayani industri pelayaran dengan
            standar internasional — aman, cepat, dan terpercaya.
          </p>
        </div>
      </section>

      {/* ===== Stats Bar ===== */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-brand-gray/15 rounded-2xl overflow-hidden shadow-xl bg-white">
          {facts.map((fact, i) => (
            <div key={i} className="bg-white p-6 sm:p-8 text-center flex flex-col items-center justify-center">
              <span className="text-3xl mb-2">{fact.icon}</span>
              <p className="text-2xl sm:text-3xl font-extrabold text-brand-navy mb-1">{fact.value}</p>
              <p className="text-xs sm:text-sm text-brand-gray leading-snug">{fact.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Company Profile / History ===== */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-brand-orange font-semibold tracking-[0.2em] text-xs uppercase mb-3">
                Company Profile
              </p>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-brand-navy tracking-tight mb-6">
                PT. Primamas Segara Unggul
              </h2>
              <div className="space-y-4 text-brand-gray leading-relaxed">
                <p>
                  PT. Primamas Segara Unggul didirikan pada{" "}
                  <strong className="text-brand-navy">8 Juni 1991</strong>. Lokasi
                  kami berada dalam radius{" "}
                  <strong className="text-brand-navy">7 kilometer</strong> dari
                  Surabaya International Port dan{" "}
                  <strong className="text-brand-navy">8.4 kilometer</strong> dari
                  Surabaya Teluk Lamong Port — sangat strategis bagi industri
                  pelayaran.
                </p>
                <p>
                  Kami beroperasi dengan standar manajemen tinggi untuk
                  penyimpanan kontainer, pergerakan, perbaikan, inspeksi,
                  pembersihan, dan pergudangan. Depo seluas{" "}
                  <strong className="text-brand-navy">60.000 m²</strong> dengan
                  peralatan yang mampu menumpuk hingga{" "}
                  <strong className="text-brand-navy">8 kontainer</strong>, serta
                  didukung <strong className="text-brand-navy">165 karyawan</strong>{" "}
                  yang memberikan yang terbaik untuk kebutuhan pelanggan.
                </p>
                <p>
                  Pada <strong className="text-brand-navy">1 Januari 2017</strong>,
                  Primamas mendirikan depo kedua seluas{" "}
                  <strong className="text-brand-navy">15.000 m²</strong>, berlokasi
                  hanya <strong className="text-brand-navy">2 km</strong> dari depo
                  pertama. Dengan pengalaman lebih dari 30 tahun, layanan 24 jam,
                  dan sistem terkomputerisasi, kami mendukung kebutuhan pelanggan
                  secara lebih baik, cepat, aman, dan terpercaya.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-brand-orange/5 rounded-3xl rotate-2" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-brand-gray/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/about/history.jpg"
                  alt="Sejarah PT Primamas Segara Unggul"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Statement of Facts ===== */}
      <section className="py-20 bg-white border-y border-brand-gray/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-4 bg-brand-orange/5 rounded-3xl -rotate-2" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-brand-gray/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/about/statement-of-facts.jpg"
                  alt="Statement of Facts PT Primamas Segara Unggul"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-brand-orange font-semibold tracking-[0.2em] text-xs uppercase mb-3">
                Statement of Facts
              </p>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-brand-navy tracking-tight mb-6">
                Kepercayaan &amp; Fakta Nyata
              </h2>
              <div className="space-y-4 text-brand-gray leading-relaxed">
                <p>
                  Kami adalah <strong className="text-brand-navy">salah satu dari 3 depo kontainer</strong> di
                  Surabaya yang dipercaya Bea Cukai (Customs) sebagai{" "}
                  <strong className="text-brand-orange">Hoarding Yard</strong> dan
                  untuk lokasi kontainer PLP.
                </p>
                <p>
                  Terdapat 15 depo kontainer di wilayah Surabaya, namun kami
                  berkontribusi{" "}
                  <strong className="text-brand-navy">20% dari total volume kontainer</strong>{" "}
                  yang beredar di Surabaya.
                </p>
                <p>
                  Kami menyadari bahwa pengurangan biaya rantai pasok semakin
                  penting bagi setiap bisnis untuk mempertahankan keunggulan
                  kompetitif. Operasi pergudangan dan logistik kami memberikan
                  hasil terbaik bagi pelanggan dalam pengurangan biaya sekaligus
                  meningkatkan layanan kepada pelanggan mereka.
                </p>
                <p>
                  Saat ini, depo kami beroperasi{" "}
                  <strong className="text-brand-navy">24 jam</strong> dengan sistem
                  terkomputerisasi yang membantu mitra bisnis melayani
                  pelanggannya lebih baik dari sebelumnya.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Our Motto ===== */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-brand-orange font-semibold tracking-[0.2em] text-xs uppercase mb-3">
              Our Motto
            </p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-brand-navy tracking-tight">
              Filosofi Kami
            </h2>
          </div>

          <div className="relative rounded-3xl overflow-hidden mb-12">
            <div className="absolute inset-0 bg-brand-navy/85 mix-blend-multiply" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about/our-motto.jpg"
              alt="Motto PT Primamas Segara Unggul"
              className="w-full h-[300px] sm:h-[380px] object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <blockquote className="text-center max-w-3xl">
                <svg className="w-10 h-10 mx-auto text-brand-orange mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-snug mb-4">
                  &quot;PT. Primamas Segara Unggul akan selalu berusaha membangun
                  masa depan yang lebih baik.&quot;
                </p>
              </blockquote>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "🔧",
                title: "Inovasi Berkelanjutan",
                desc: "Terus meninjau dan meningkatkan layanan yang ada dengan solusi inovatif dan efektif.",
              },
              {
                icon: "🤝",
                title: "Pelanggan sebagai Mitra",
                desc: "Memperlakukan pelanggan sebagai mitra menuju masa depan yang lebih baik, dengan komitmen terhadap keunggulan.",
              },
              {
                icon: "💡",
                title: "Terbuka terhadap Masukan",
                desc: "Selalu menerima saran dan ide dari Anda untuk perbaikan yang mendukung kesuksesan bersama.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 border border-brand-gray/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-brand-orange/10 rounded-xl flex items-center justify-center text-2xl mb-5">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-brand-navy mb-2">{item.title}</h3>
                <p className="text-sm text-brand-gray leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== K3 Safety Policy ===== */}
      <section className="py-20 bg-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-4 bg-brand-orange/10 rounded-3xl rotate-2" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/about/k3safety.jpeg"
                  alt="K3 Safety PT Primamas Segara Unggul"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-brand-orange font-semibold tracking-[0.2em] text-xs uppercase mb-3">
                Environment, Safety &amp; Health Policy
              </p>
              <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-6">
                Komitmen Keselamatan &amp; Kesehatan Kerja
              </h2>
              <div className="space-y-4 text-brand-gray leading-relaxed">
                <p>
                  Kami berkomitmen penuh terhadap{" "}
                  <strong className="text-white">lingkungan, keselamatan, dan kesehatan kerja</strong>{" "}
                  dalam setiap aspek operasional kami.
                </p>
                <ul className="space-y-3">
                  {[
                    "Menerapkan standar K3 internasional di seluruh area depo",
                    "Pelatihan keselamatan rutin bagi seluruh 165 karyawan",
                    "Perawatan peralatan berkala untuk menjamin keamanan operasi",
                    "Pengelolaan limbah & lingkungan sesuai ISO 14001",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-brand-orange/20 text-brand-orange flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="text-sm text-brand-gray">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Certification ===== */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-brand-orange font-semibold tracking-[0.2em] text-xs uppercase mb-3">
              Certification
            </p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-brand-navy tracking-tight mb-4">
              Sertifikasi Internasional
            </h2>
            <p className="text-brand-gray text-lg">
              Diakui secara internasional atas komitmen kami terhadap kualitas,
              lingkungan, keselamatan kerja, dan keamanan rantai pasok.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="group bg-white rounded-2xl p-6 border border-brand-gray/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center"
              >
                <div className="w-full aspect-[3/4] bg-brand-bg rounded-xl overflow-hidden mb-4 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cert.file}
                    alt={`${cert.code} - ${cert.title}`}
                    className="w-full h-full object-contain p-2"
                  />
                </div>
                <h3 className="font-bold text-brand-navy text-sm mb-1">{cert.code}</h3>
                <p className="text-xs text-brand-gray">{cert.title}</p>
              </div>
            ))}
          </div>

          {/* Address + Contact CTA */}
          <div className="mt-16 rounded-3xl bg-brand-navy text-white p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.06]">
              <div className="w-full h-full" style={{ backgroundImage: "radial-gradient(circle at 80% 20%, #FF6B00 0, transparent 30%)" }} />
            </div>
            <div className="relative grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-6">Kunjungi Kami</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-brand-orange/20 text-brand-orange flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </span>
                    <div>
                      <p className="font-semibold mb-0.5">Kantor Pusat (Depo 55)</p>
                      <p className="text-brand-gray">JL. Kalianak Barat, No. 55 A-BLK, Kalianak, Kec. Asem Rowo, Kota SBY, Jawa Timur 60183</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-brand-orange/20 text-brand-orange flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </span>
                    <div>
                      <p className="font-semibold mb-0.5">Telepon</p>
                      <p className="text-brand-gray">+62 31 7495119 - 21 (hunting) · +62 31 7484416 (TPP)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-brand-orange/20 text-brand-orange flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </span>
                    <div>
                      <p className="font-semibold mb-0.5">Email</p>
                      <p className="text-brand-gray">cs@primamas.com · helpdesktpp@primamas.com</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-4">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center px-8 py-4 bg-brand-orange hover:bg-brand-orange/90 text-white rounded-xl font-semibold transition-colors shadow-lg"
                >
                  Jelajahi Layanan Kami
                </Link>
                <Link
                  href="/#kontak"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl font-semibold transition-colors backdrop-blur-sm"
                >
                  Hubungi Kami
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
