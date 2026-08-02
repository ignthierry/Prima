"use client";
import { useState } from "react";

const tabs = [
  "E-Faktur",
  "TPP",
  "TPS PLP",
  "PJT",
  "LCL",
  "Depo D/O",
  "Empty Cont"
];

export default function TrackingHub() {
  const [activeTab, setActiveTab] = useState("TPP");
  const [searchValue, setSearchValue] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchValue) return;
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setIsSearching(false);
      alert(`Menampilkan hasil dummy untuk: ${searchValue} di layanan ${activeTab}`);
    }, 800);
  };

  return (
    <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-brand-gray/20">
      {/* Tabs */}
      <div className="flex overflow-x-auto bg-brand-bg scrollbar-hide border-b border-brand-gray/20">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap px-6 py-4 text-sm font-semibold transition-colors relative ${
              activeTab === tab
                ? "text-brand-navy bg-white"
                : "text-brand-gray hover:text-brand-navy hover:bg-white/50"
            }`}
          >
            {tab}
            {activeTab === tab && (
              <span className="absolute top-0 left-0 right-0 h-1 bg-brand-orange" />
            )}
          </button>
        ))}
      </div>

      {/* Form Content */}
      <div className="p-6 sm:p-8">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-brand-navy mb-2">Lacak Status {activeTab}</h3>
          <p className="text-brand-gray text-sm">Masukkan nomor kontainer, BL, atau referensi invoice Anda untuk melihat status secara real-time.</p>
        </div>

        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value.toUpperCase())}
              placeholder="Contoh: MSKU1234567"
              className="w-full px-4 py-3 rounded-lg border border-brand-gray/30 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none transition-all font-mono text-brand-navy uppercase"
            />
          </div>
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
            ) : "Lacak Status"}
          </button>
        </form>
      </div>
    </div>
  );
}
