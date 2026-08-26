import React, { useState } from "react";
import { FiFilter, FiRefreshCw, FiX } from "react-icons/fi";
import { PROGRAMS } from "../constants/programs";

export default function FilterBar({
  filterProdi, setFilterProdi,
  filterTahun, setFilterTahun,
  filterTipe, setFilterTipe
}) {
  const [showFilters, setShowFilters] = useState(false);
  const isFiltered = filterProdi || filterTahun || filterTipe;

  const handleReset = () => {
    setFilterProdi("");
    setFilterTahun("");
    setFilterTipe("");
  };

  // Gaya dropdown dengan aksen hijau
  const selectStyle = "appearance-none pl-4 pr-10 py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-700 cursor-pointer hover:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all";

  return (
    <div className="max-w-6xl mx-auto mb-8 px-4">
      
      {/* ================= TOMBOL FILTER ================= */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
          showFilters 
            ? "bg-green-600 text-white shadow-lg shadow-emerald-700/20" 
            : "bg-white border border-emerald-600 text-emerald-700 hover:bg-emerald-50"
        }`}
      >
        {showFilters ? <FiX /> : <FiFilter />}
        {showFilters ? "Tutup Filter" : "Filter Koleksi"}
        {isFiltered && !showFilters && <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>}
      </button>

      {/* ================= PANEL FILTER (HIJAU) ================= */}
      <div className={`grid transition-all duration-300 ease-in-out  ${showFilters ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div className="bg-green-600 border rounded-2xl p-4 flex flex-wrap items-center gap-3">
            
            <select className={`${selectStyle} ${filterTahun ? "border-emerald-600 ring-1 ring-emerald-600" : ""}`} value={filterTahun} onChange={e => setFilterTahun(e.target.value)}>
              <option value="">Semua Tahun</option>
              {["2026", "2025", "2024", "2023", "2022"].map(y => <option key={y} value={y}>{y}</option>)}
            </select>

            <select className={`${selectStyle} ${filterProdi ? "border-emerald-600 ring-1 ring-emerald-600" : ""}`} value={filterProdi} onChange={e => setFilterProdi(e.target.value)}>
              <option value="">Semua Program Studi</option>
              {Object.keys(PROGRAMS).map(key => <option key={key} value={key}>{PROGRAMS[key]}</option>)}
            </select>

            <select className={`${selectStyle} ${filterTipe ? "border-emerald-600 ring-1 ring-emerald-600" : ""}`} value={filterTipe} onChange={e => setFilterTipe(e.target.value)}>
              <option value="">Semua Tipe</option>
              <option value="Laporan KP">Laporan KP</option>
              <option value="Skripsi">Skripsi</option>
            </select>

          </div>
        </div>
      </div>
    </div>
  );
}