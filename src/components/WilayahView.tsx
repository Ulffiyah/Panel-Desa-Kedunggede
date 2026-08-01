import React, { useState } from "react";
import {
  MapPin,
  Search,
  Plus,
  Users,
  Building,
  Phone,
  Trash2,
  CheckCircle2,
  X,
  Compass,
  Building2,
  ShieldCheck,
  PhoneCall,
} from "lucide-react";
import { WilayahRTRW } from "../types";

interface WilayahViewProps {
  wilayahList: WilayahRTRW[];
  onAddWilayah: (data: Omit<WilayahRTRW, "id">) => void;
  onDeleteWilayah: (id: string) => void;
  searchQuery: string;
}

export function WilayahView({
  wilayahList,
  onAddWilayah,
  onDeleteWilayah,
  searchQuery: globalSearchQuery,
}: WilayahViewProps) {
  const [localSearch, setLocalSearch] = useState("");
  const [selectedDusun, setSelectedDusun] = useState<string>("ALL");
  const [selectedRW, setSelectedRW] = useState<string>("ALL");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Form states
  const [dusun, setDusun] = useState("");
  const [namaKadus, setNamaKadus] = useState("");
  const [noHpKadus, setNoHpKadus] = useState("");
  const [rw, setRw] = useState("");
  const [namaKetuaRW, setNamaKetuaRW] = useState("");
  const [noHpRW, setNoHpRW] = useState("");
  const [rt, setRt] = useState("");
  const [namaKetuaRT, setNamaKetuaRT] = useState("");
  const [noHpRT, setNoHpRT] = useState("");
  const [keterangan, setKeterangan] = useState("");

  const effectiveSearch = (localSearch || globalSearchQuery).toLowerCase();

  // Extract unique dusun and rw list for filters
  const uniqueDusunList = Array.from(new Set(wilayahList.map((w) => w.dusun))).filter(Boolean);
  const uniqueRWList = Array.from(new Set(wilayahList.map((w) => w.rw))).filter(Boolean);

  const filteredWilayah = wilayahList.filter((item) => {
    const matchesSearch =
      item.dusun.toLowerCase().includes(effectiveSearch) ||
      item.namaKadus.toLowerCase().includes(effectiveSearch) ||
      item.rw.toLowerCase().includes(effectiveSearch) ||
      (item.namaKetuaRW && item.namaKetuaRW.toLowerCase().includes(effectiveSearch)) ||
      item.rt.toLowerCase().includes(effectiveSearch) ||
      (item.namaKetuaRT && item.namaKetuaRT.toLowerCase().includes(effectiveSearch)) ||
      (item.keterangan && item.keterangan.toLowerCase().includes(effectiveSearch));

    const matchesDusun = selectedDusun === "ALL" || item.dusun === selectedDusun;
    const matchesRW = selectedRW === "ALL" || item.rw === selectedRW;

    return matchesSearch && matchesDusun && matchesRW;
  });

  const totalDusun = new Set(wilayahList.map((w) => w.dusun)).size;
  const totalRW = new Set(wilayahList.map((w) => `${w.dusun}-${w.rw}`)).size;
  const totalRT = wilayahList.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dusun.trim() || !rw.trim() || !rt.trim()) return;

    onAddWilayah({
      dusun: dusun.trim(),
      namaKadus: namaKadus.trim(),
      noHpKadus: noHpKadus.trim(),
      rw: rw.trim().toUpperCase().startsWith("RW") ? rw.trim() : `RW ${rw.trim()}`,
      namaKetuaRW: namaKetuaRW.trim(),
      noHpRW: noHpRW.trim(),
      rt: rt.trim().toUpperCase().startsWith("RT") ? rt.trim() : `RT ${rt.trim()}`,
      namaKetuaRT: namaKetuaRT.trim(),
      noHpRT: noHpRT.trim(),
      keterangan: keterangan.trim(),
    });

    // Reset form
    setDusun("");
    setNamaKadus("");
    setNoHpKadus("");
    setRw("");
    setNamaKetuaRW("");
    setNoHpRW("");
    setRt("");
    setNamaKetuaRT("");
    setNoHpRT("");
    setKeterangan("");
    setIsModalOpen(false);

    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Toast alert */}
      {showSuccessToast && (
        <div className="fixed top-5 right-5 z-50 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-lg flex items-center space-x-2 text-xs font-semibold animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          <span>Data Wilayah RT/RW/Kadus berhasil ditambahkan!</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Compass className="w-4 h-4" />
              <span>Peta Struktur Organisasi &amp; Wilayah</span>
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Pencarian &amp; Pengelolaan RT, RW, dan Kadus
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-xl">
              Cari kontak pengurus Dusun (Kadus), RW, dan RT secara mandiri, atau tambahkan data wilayah baru ke dalam sistem.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center space-x-2 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah RT / RW / Kadus</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-slate-100">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
            <span className="text-[10px] text-slate-500 font-bold uppercase block">Total Kadus (Dusun)</span>
            <span className="text-lg font-black text-blue-600">{totalDusun}</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
            <span className="text-[10px] text-slate-500 font-bold uppercase block">Total RW</span>
            <span className="text-lg font-black text-blue-600">{totalRW}</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
            <span className="text-[10px] text-slate-500 font-bold uppercase block">Total RT</span>
            <span className="text-lg font-black text-blue-600">{totalRT}</span>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Search bar */}
          <div className="relative sm:col-span-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Cari RT, RW, Dusun, atau Nama Pengurus..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* Dusun Filter */}
          <div>
            <select
              value={selectedDusun}
              onChange={(e) => setSelectedDusun(e.target.value)}
              className="w-full py-2 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-blue-500 focus:outline-none"
            >
              <option value="ALL">Semua Kadus / Dusun</option>
              {uniqueDusunList.map((d, idx) => (
                <option key={idx} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* RW Filter */}
          <div>
            <select
              value={selectedRW}
              onChange={(e) => setSelectedRW(e.target.value)}
              className="w-full py-2 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-blue-500 focus:outline-none"
            >
              <option value="ALL">Semua RW</option>
              {uniqueRWList.map((r, idx) => (
                <option key={idx} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Content List / Cards */}
      {filteredWilayah.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 space-y-3">
          <MapPin className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-800">
            {wilayahList.length === 0
              ? "Belum Ada Data RT, RW, atau Kadus"
              : "Tidak Ada Wilayah Yang Cocok"}
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            {wilayahList.length === 0
              ? "Data wilayah RT, RW, dan Kadus masih kosong. Anda dapat menambahkan unit RT / RW / Kadus baru secara manual melalui tombol di bawah."
              : "Coba ubah kata kunci pencarian atau reset filter wilayah."}
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition inline-flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Data RT / RW / Kadus</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredWilayah.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:border-blue-300 transition space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Header Tag */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
                    <span className="bg-slate-100 text-slate-700 border border-slate-200 text-[10px] font-bold px-2 py-0.5 rounded-md">
                      {item.dusun}
                    </span>
                    <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-md">
                      {item.rw}
                    </span>
                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-md">
                      {item.rt}
                    </span>
                  </div>

                  <button
                    onClick={() => onDeleteWilayah(item.id)}
                    title="Hapus Data Wilayah"
                    className="text-slate-400 hover:text-rose-600 transition p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Dusun & Kadus Info */}
                <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 text-[11px] font-medium flex items-center">
                      <Building2 className="w-3.5 h-3.5 mr-1 text-blue-600" />
                      Kepala Dusun (Kadus)
                    </span>
                    <span className="font-bold text-slate-900">
                      {item.namaKadus || "-"}
                    </span>
                  </div>
                  {item.noHpKadus && (
                    <div className="flex justify-end">
                      <a
                        href={`https://wa.me/${item.noHpKadus.replace(/^0/, "62")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] text-emerald-600 hover:underline inline-flex items-center font-medium"
                      >
                        <PhoneCall className="w-3 h-3 mr-1" />
                        {item.noHpKadus}
                      </a>
                    </div>
                  )}
                </div>

                {/* RW Info */}
                <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 text-[11px] font-medium flex items-center">
                      <Building className="w-3.5 h-3.5 mr-1 text-indigo-600" />
                      Ketua {item.rw}
                    </span>
                    <span className="font-bold text-slate-900">
                      {item.namaKetuaRW || "-"}
                    </span>
                  </div>
                  {item.noHpRW && (
                    <div className="flex justify-end">
                      <a
                        href={`https://wa.me/${item.noHpRW.replace(/^0/, "62")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] text-emerald-600 hover:underline inline-flex items-center font-medium"
                      >
                        <PhoneCall className="w-3 h-3 mr-1" />
                        {item.noHpRW}
                      </a>
                    </div>
                  )}
                </div>

                {/* RT Info */}
                <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 text-[11px] font-medium flex items-center">
                      <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                      Ketua {item.rt}
                    </span>
                    <span className="font-bold text-slate-900">
                      {item.namaKetuaRT || "-"}
                    </span>
                  </div>
                  {item.noHpRT && (
                    <div className="flex justify-end">
                      <a
                        href={`https://wa.me/${item.noHpRT.replace(/^0/, "62")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] text-emerald-600 hover:underline inline-flex items-center font-medium"
                      >
                        <PhoneCall className="w-3 h-3 mr-1" />
                        {item.noHpRT}
                      </a>
                    </div>
                  )}
                </div>

                {item.keterangan && (
                  <p className="text-[11px] text-slate-500 pt-1 border-t border-slate-100 italic">
                    Note: {item.keterangan}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Add Wilayah */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 shadow-xl relative text-slate-900 my-8">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 border-b border-slate-100 pb-4 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Tambah Data RT, RW, dan Kadus
                </h3>
                <p className="text-xs text-slate-500">
                  Daftarkan unit wilayah lingkungan baru beserta kontak pengurusnya
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Dusun & Kadus Section */}
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-3">
                <span className="font-bold text-blue-700 text-xs block">
                  1. Informasi Kadus / Dusun
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Nama Dusun / Wilayah <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={dusun}
                      onChange={(e) => setDusun(e.target.value)}
                      placeholder="Contoh: Dusun Krajan / Dusun 1"
                      required
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Nama Kepala Dusun (Kadus)
                    </label>
                    <input
                      type="text"
                      value={namaKadus}
                      onChange={(e) => setNamaKadus(e.target.value)}
                      placeholder="Contoh: Bpk. Bambang"
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    No. HP / WA Kadus
                  </label>
                  <input
                    type="text"
                    value={noHpKadus}
                    onChange={(e) => setNoHpKadus(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* RW Section */}
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-3">
                <span className="font-bold text-indigo-700 text-xs block">
                  2. Informasi RW (Rukun Warga)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Nomor RW <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={rw}
                      onChange={(e) => setRw(e.target.value)}
                      placeholder="Contoh: RW 08"
                      required
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Nama Ketua RW
                    </label>
                    <input
                      type="text"
                      value={namaKetuaRW}
                      onChange={(e) => setNamaKetuaRW(e.target.value)}
                      placeholder="Contoh: Bpk. H. Sukarno"
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    No. HP / WA Ketua RW
                  </label>
                  <input
                    type="text"
                    value={noHpRW}
                    onChange={(e) => setNoHpRW(e.target.value)}
                    placeholder="Contoh: 082198765432"
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* RT Section */}
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-3">
                <span className="font-bold text-emerald-700 text-xs block">
                  3. Informasi RT (Rukun Tetangga)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Nomor RT <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={rt}
                      onChange={(e) => setRt(e.target.value)}
                      placeholder="Contoh: RT 04"
                      required
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      Nama Ketua RT
                    </label>
                    <input
                      type="text"
                      value={namaKetuaRT}
                      onChange={(e) => setNamaKetuaRT(e.target.value)}
                      placeholder="Contoh: Bpk. Slamet"
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    No. HP / WA Ketua RT
                  </label>
                  <input
                    type="text"
                    value={noHpRT}
                    onChange={(e) => setNoHpRT(e.target.value)}
                    placeholder="Contoh: 085612344321"
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Catatan / Keterangan Wilayah
                </label>
                <input
                  type="text"
                  value={keterangan}
                  onChange={(e) => setKeterangan(e.target.value)}
                  placeholder="Contoh: Mencakup Blok A s/d C Perumahan Asri"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 rounded-xl font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs"
                >
                  Simpan Wilayah
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
