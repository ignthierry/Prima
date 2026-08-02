"use client";
import { useState } from "react";

/* ============================================================
   PSU TRACKING HUB — 7 Modul Pelacakan & Portal
   Tab lengkap, form spesifik per modul, hasil tabel responsif
   dengan badge status + animasi transisi.
   ============================================================ */

type TabId =
  | "efaktur"
  | "tpp"
  | "tps"
  | "pjt"
  | "lcl"
  | "depo"
  | "empty";

interface SearchResult {
  id: number;
  container: string;
  sizeType: string;
  consignee: string;
  dateIn: string;
  status: "IN DEPO" | "RELEASED" | "PENDING";
  sppb: string;
  vessel?: string;
}

interface TabConfig {
  id: TabId;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  placeholder: string;
  secondaryField?: { key: string; label: string; placeholder: string; type?: string };
}

const iconPaths: Record<string, React.ReactNode> = {
  efaktur: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  tpp: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M3 7c0 2.21 3.582 4 8 4s8-1.79 8-4M3 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
    </svg>
  ),
  tps: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  pjt: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  lcl: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  depo: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  empty: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
};

const tabs: TabConfig[] = [
  {
    id: "efaktur",
    label: "E-Faktur",
    shortLabel: "E-Faktur",
    icon: iconPaths.efaktur,
    title: "Download E-Faktur",
    desc: "Unduh invoice pajak resmi (PDF) dengan memilih format & key verifikasi.",
    placeholder: "Nomor Invoice (cth: 2X-123456 atau PSU-2X-123456)",
    secondaryField: {
      key: "npwp",
      label: "Key / NPWP",
      placeholder: "NPWP 16 digit atau Key Faktur Pajak",
    },
  },
  {
    id: "tpp",
    label: "TPP Container",
    shortLabel: "TPP",
    icon: iconPaths.tpp,
    title: "Lacak TPP Container",
    desc: "Cari status penimbunan sementara via Container / BL / Invoice.",
    placeholder: "Container / BL / Invoice (cth: MSKU1234567)",
  },
  {
    id: "tps",
    label: "TPS PLP",
    shortLabel: "TPS PLP",
    icon: iconPaths.tps,
    title: "Lacak TPS PLP",
    desc: "Cek status TPS PLP via PLP No / Container No.",
    placeholder: "PLP No / Container No",
  },
  {
    id: "pjt",
    label: "PJT",
    shortLabel: "PJT",
    icon: iconPaths.pjt,
    title: "Lacak PJT",
    desc: "Telusuri status Perusahaan Jasa Titipan via PLP / BL / Container.",
    placeholder: "PLP / BL / Container No",
  },
  {
    id: "lcl",
    label: "LCL Manifest",
    shortLabel: "LCL",
    icon: iconPaths.lcl,
    title: "Lacak LCL Manifest",
    desc: "Cari konsolidasi muatan via Container / Master BL No.",
    placeholder: "Container / Master BL No",
  },
  {
    id: "depo",
    label: "Depo D/O",
    shortLabel: "Depo D/O",
    icon: iconPaths.depo,
    title: "Cek Depo D/O",
    desc: "Validasi Delivery Order dan seal number kontainer.",
    placeholder: "Container Number (cth: MSKU1234567)",
  },
  {
    id: "empty",
    label: "Empty Cont",
    shortLabel: "Empty",
    icon: iconPaths.empty,
    title: "Cek Empty Container",
    desc: "Lihat stok & pergerakan kontainer kosong per principle.",
    placeholder: "Container No / Principle Code",
  },
];

// Mock data hasil pencarian — nanti diganti fetch ke backend
const mockResults: Record<TabId, SearchResult[]> = {
  efaktur: [
    { id: 1, container: "2X-001234", sizeType: "PDF", consignee: "PT Karya Abadi Jaya", dateIn: "01/08/2026", status: "RELEASED", sppb: "INV/2026/001234" },
    { id: 2, container: "PSU-2X-008765", sizeType: "PDF", consignee: "PT Samudra Makmur", dateIn: "29/07/2026", status: "RELEASED", sppb: "INV/2026/008765" },
  ],
  tpp: [
    { id: 3, container: "MSKU789012", sizeType: "40' HC Dry", consignee: "PT ABC Logistik", dateIn: "01/08/2026", status: "IN DEPO", sppb: "123456/WBC/2026", vessel: "KM JAYA 88" },
    { id: 4, container: "SUDU345678", sizeType: "20' Standard", consignee: "PT XYZ Internasional", dateIn: "29/07/2026", status: "RELEASED", sppb: "654321/WBC/2026", vessel: "MV BUMI LAUT" },
    { id: 5, container: "TCNU112233", sizeType: "40' HC Reefer", consignee: "PT Sumber Rejeki", dateIn: "31/07/2026", status: "PENDING", sppb: "-", vessel: "KM SEGARA 01" },
  ],
  tps: [
    { id: 6, container: "PLP-2026-001", sizeType: "40' HC Dry", consignee: "PT Indah Cargo", dateIn: "30/07/2026", status: "IN DEPO", sppb: "098765/WBC/2026", vessel: "MV NUSANTARA 5" },
  ],
  pjt: [
    { id: 7, container: "MSKU556677", sizeType: "20' Standard", consignee: "PT Bintang Express", dateIn: "28/07/2026", status: "RELEASED", sppb: "112233/WBC/2026", vessel: "KM GEMILANG" },
    { id: 8, container: "CMAU889900", sizeType: "40' HC Dry", consignee: "PT Delta Sakti", dateIn: "02/08/2026", status: "PENDING", sppb: "-", vessel: "MV PELITA 9" },
  ],
  lcl: [
    { id: 9, container: "MSKU445566", sizeType: "40' HC Dry", consignee: "PT Maju Bersama", dateIn: "27/07/2026", status: "IN DEPO", sppb: "445566/WBC/2026", vessel: "KM ARJUNA" },
  ],
  depo: [
    { id: 10, container: "MSKU112233", sizeType: "40' HC Dry", consignee: "PT Sentosa Kargo", dateIn: "01/08/2026", status: "IN DEPO", sppb: "SEAL: 88213" },
    { id: 11, container: "TRLU778899", sizeType: "20' Standard", consignee: "PT Global Transport", dateIn: "30/07/2026", status: "RELEASED", sppb: "SEAL: 44120" },
  ],
  empty: [
    { id: 12, container: "MSKU990011", sizeType: "40' HC Dry", consignee: "MAERSK LINE", dateIn: "01/08/2026", status: "IN DEPO", sppb: "Grade A · MFG 2024" },
    { id: 13, container: "HLXU221133", sizeType: "20' Standard", consignee: "HAPAG-LLOYD", dateIn: "31/07/2026", status: "IN DEPO", sppb: "Grade B · MFG 2023" },
  ],
};

const statusStyles: Record<SearchResult["status"], { bg: string; color: string; border: string; dot: string }> = {
  "IN DEPO": { bg: "#D1FAE5", color: "#065F46", border: "rgba(16,185,129,0.3)", dot: "#10B981" },
  "RELEASED": { bg: "#DBEAFE", color: "#1E40AF", border: "rgba(59,130,246,0.3)", dot: "#3B82F6" },
  "PENDING": { bg: "#FEF3C7", color: "#92400E", border: "rgba(245,158,11,0.3)", dot: "#F59E0B" },
};

export default function TrackingHub() {
  const [activeTab, setActiveTab] = useState<TabId>("tpp");
  const [primaryValue, setPrimaryValue] = useState("");
  const [secondaryValue, setSecondaryValue] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<SearchResult[] | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState<keyof SearchResult>("dateIn");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const activeConfig = tabs.find((t) => t.id === activeTab)!;

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    // Reset hasil saat pindah tab
    setResults(null);
    setHasSearched(false);
    setPrimaryValue("");
    setSecondaryValue("");
    setError("");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = (primaryValue || secondaryValue).trim();
    if (!query) {
      setError("Mohon isi minimal satu kolom pencarian.");
      return;
    }

    setIsSearching(true);
    setError("");
    setHasSearched(false);

    // Simulasi API call — ganti dengan fetch ke backend PSU nanti
    setTimeout(() => {
      setIsSearching(false);
      const base = mockResults[activeTab] || [];
      const filtered = base.filter(
        (r) =>
          r.container.toLowerCase().includes(query.toLowerCase()) ||
          r.consignee.toLowerCase().includes(query.toLowerCase()) ||
          r.sppb.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
      setHasSearched(true);
    }, 700);
  };

  const handleReset = () => {
    setPrimaryValue("");
    setSecondaryValue("");
    setResults(null);
    setHasSearched(false);
    setError("");
  };

  const handleExportExcel = () => {
    if (!results?.length) return;
    const headers = ["Container", "Size/Type", "Consignee", "Date In", "Status", "SPPB"];
    const rows = results.map((r) => [r.container, r.sizeType, r.consignee, r.dateIn, r.status, r.sppb]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `PSU_${activeTab}_export.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    if (!results?.length) return;
    window.print();
  };

  const sortedResults = results
    ? [...results].sort((a, b) => {
        const av = String(a[sortBy] || "");
        const bv = String(b[sortBy] || "");
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      })
    : [];

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-brand-gray/20">
      {/* ===== Tabs Bar ===== */}
      <div className="flex overflow-x-auto bg-brand-bg scrollbar-hide border-b border-brand-gray/20">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`whitespace-nowrap px-4 sm:px-6 py-4 text-sm font-semibold transition-all duration-200 relative flex items-center gap-2 ${
                isActive
                  ? "text-brand-navy bg-white"
                  : "text-brand-gray hover:text-brand-navy hover:bg-white/50"
              }`}
            >
              <span className={isActive ? "text-brand-orange" : "text-brand-gray/70"}>{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
              {isActive && (
                <span className="absolute top-0 left-0 right-0 h-[3px] bg-brand-orange shadow-[0_0_12px_rgba(255,107,0,0.5)]" />
              )}
            </button>
          );
        })}
      </div>

      {/* ===== Form Content ===== */}
      <div className="p-6 sm:p-8">
        <div className="mb-6" key={activeTab}>
          <div className="flex items-center gap-3 mb-2">
            <span className="w-10 h-10 rounded-lg bg-brand-orange/10 text-brand-orange flex items-center justify-center">
              {activeConfig.icon}
            </span>
            <h3 className="text-xl font-bold text-brand-navy">{activeConfig.title}</h3>
          </div>
          <p className="text-brand-gray text-sm">{activeConfig.desc}</p>
        </div>

        <form onSubmit={handleSearch} className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                value={primaryValue}
                onChange={(e) => setPrimaryValue(e.target.value.toUpperCase())}
                placeholder={activeConfig.placeholder}
                className="w-full px-4 py-3 rounded-lg border border-brand-gray/30 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all font-mono text-brand-navy uppercase"
              />
            </div>
            {activeConfig.secondaryField && (
              <div className="flex-1 relative">
                <input
                  type={activeConfig.secondaryField.type || "text"}
                  value={secondaryValue}
                  onChange={(e) => setSecondaryValue(e.target.value.toUpperCase())}
                  placeholder={activeConfig.secondaryField.placeholder}
                  className="w-full px-4 py-3 rounded-lg border border-brand-gray/30 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all font-mono text-brand-navy uppercase"
                />
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              disabled={isSearching}
              className="px-8 py-3 bg-brand-orange hover:bg-brand-orange/90 text-white rounded-lg font-semibold transition-colors shadow-md flex items-center justify-center min-w-[140px] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSearching ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Mencari...
                </span>
              ) : (
                <>
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Lacak Status
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-3 border border-brand-gray/30 text-brand-gray hover:bg-brand-bg hover:border-brand-orange/40 hover:text-brand-navy rounded-lg font-semibold transition-colors"
            >
              Reset
            </button>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm flex items-center gap-2 animate-slide-in">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}
        </form>

        {/* ===== Hasil Pencarian (lazy render) ===== */}
        {hasSearched && (
          <div className="mt-8 animate-slide-up">
            {/* Header hasil + aksi */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h4 className="text-lg font-bold text-brand-navy">
                  Hasil Pencarian: {activeConfig.label}
                </h4>
                <p className="text-sm text-brand-gray">
                  {results?.length ?? 0} record ditemukan untuk &quot;{(primaryValue || secondaryValue).trim()}&quot;
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleExportExcel}
                  disabled={!results?.length}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-brand-gray/30 text-brand-navy hover:border-brand-orange hover:text-brand-orange transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Export Excel
                </button>
                <button
                  onClick={handlePrint}
                  disabled={!results?.length}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-brand-gray/30 text-brand-navy hover:border-brand-orange hover:text-brand-orange transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Print
                </button>
              </div>
            </div>

            {/* Sorting sederhana */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-medium text-brand-gray">Urutkan:</span>
              {(["dateIn", "container", "status"] as const).map((col) => (
                <button
                  key={col}
                  onClick={() => {
                    if (sortBy === col) {
                      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
                    } else {
                      setSortBy(col);
                      setSortDir("asc");
                    }
                  }}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                    sortBy === col
                      ? "bg-brand-orange/10 text-brand-orange"
                      : "text-brand-gray hover:bg-brand-bg"
                  }`}
                >
                  {col === "dateIn" ? "Tanggal" : col === "container" ? "Kontainer" : "Status"}
                  {sortBy === col && (sortDir === "asc" ? " ↑" : " ↓")}
                </button>
              ))}
            </div>

            {/* Kondisi: tidak ada hasil */}
            {results && results.length === 0 && (
              <div className="p-10 text-center rounded-xl border border-dashed border-brand-gray/30 bg-brand-bg/50">
                <svg className="w-12 h-12 mx-auto text-brand-gray/40 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <p className="text-brand-navy font-semibold mb-1">Tidak ada data ditemukan</p>
                <p className="text-brand-gray text-sm">Periksa kembali nomor kontainer / BL / invoice Anda.</p>
              </div>
            )}

            {/* Tabel Desktop (>= md) */}
            {results && results.length > 0 && (
              <>
                <div className="hidden md:block overflow-x-auto rounded-xl border border-brand-gray/20">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-brand-navy text-white text-left">
                        <th className="px-4 py-3 font-semibold">Container</th>
                        <th className="px-4 py-3 font-semibold">Size/Type</th>
                        <th className="px-4 py-3 font-semibold">Consignee</th>
                        <th className="px-4 py-3 font-semibold">Date In</th>
                        <th className="px-4 py-3 font-semibold">Status</th>
                        <th className="px-4 py-3 font-semibold">SPPB / Info</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedResults.map((r, idx) => {
                        const st = statusStyles[r.status];
                        return (
                          <tr
                            key={r.id}
                            className="border-t border-brand-gray/10 hover:bg-brand-bg transition-colors animate-row-in"
                            style={{ animationDelay: `${idx * 50}ms` }}
                          >
                            <td className="px-4 py-3 font-mono font-semibold text-brand-navy">{r.container}</td>
                            <td className="px-4 py-3 text-brand-gray">{r.sizeType}</td>
                            <td className="px-4 py-3 text-brand-gray">{r.consignee}</td>
                            <td className="px-4 py-3 text-brand-gray font-mono text-xs">{r.dateIn}</td>
                            <td className="px-4 py-3">
                              <span
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold"
                                style={{ backgroundColor: st.bg, color: st.color, border: `1px solid ${st.border}` }}
                              >
                                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: st.dot }} />
                                {r.status}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-brand-gray text-xs font-mono">{r.sppb}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Kartu Mobile (< md) — stacked key-value */}
                <div className="md:hidden space-y-3">
                  {sortedResults.map((r, idx) => {
                    const st = statusStyles[r.status];
                    return (
                      <div
                        key={r.id}
                        className="rounded-xl border border-brand-gray/20 p-4 bg-white shadow-sm animate-row-in"
                        style={{ animationDelay: `${idx * 50}ms` }}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-mono font-bold text-brand-navy">{r.container}</span>
                          <span
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold"
                            style={{ backgroundColor: st.bg, color: st.color, border: `1px solid ${st.border}` }}
                          >
                            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: st.dot }} />
                            {r.status}
                          </span>
                        </div>
                        <dl className="space-y-2 text-sm">
                          <div className="flex justify-between gap-3">
                            <dt className="text-brand-gray">Size/Type</dt>
                            <dd className="font-medium text-brand-navy text-right">{r.sizeType}</dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-brand-gray">Consignee</dt>
                            <dd className="font-medium text-brand-navy text-right">{r.consignee}</dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-brand-gray">Date In</dt>
                            <dd className="font-mono text-xs text-brand-navy">{r.dateIn}</dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-brand-gray">SPPB / Info</dt>
                            <dd className="font-mono text-xs text-brand-navy text-right">{r.sppb}</dd>
                          </div>
                        </dl>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
