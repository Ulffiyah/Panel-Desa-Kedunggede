import React, { useState } from "react";
import {
  Users,
  Home,
  Wallet,
  FileCheck2,
  Megaphone,
  FileText,
  Search,
  MessageSquareWarning,
  UserPlus,
  ShieldAlert,
  ChevronRight,
  Sparkles,
  Calendar,
  Clock,
  PhoneCall,
  X,
  Bot,
  ArrowUpRight,
  TrendingUp,
  Compass,
  MapPin,
} from "lucide-react";
import {
  Warga,
  PengajuanSurat,
  TransaksiKas,
  Pengumuman,
  Agenda,
  JadwalRonda,
  TabType,
} from "../types";

interface DashboardViewProps {
  wargaList: Warga[];
  suratList: PengajuanSurat[];
  kasList: TransaksiKas[];
  pengumumanList: Pengumuman[];
  agendaList: Agenda[];
  jadwalRonda: JadwalRonda[];
  setCurrentTab: (tab: TabType) => void;
  onOpenTrackModal: () => void;
  onOpenNewCitizenModal: () => void;
  searchQuery: string;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  wargaList,
  suratList,
  kasList,
  pengumumanList,
  agendaList,
  jadwalRonda,
  setCurrentTab,
  onOpenTrackModal,
  onOpenNewCitizenModal,
  searchQuery,
}) => {
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Pengumuman | null>(null);

  // Compute Statistics
  const totalWarga = wargaList.length;
  const totalKK = wargaList.filter((w) => w.statusKepalaKeluarga).length;
  
  const totalPemasukan = kasList
    .filter((k) => k.jenis === "Pemasukan")
    .reduce((acc, curr) => acc + curr.jumlah, 0);
  const totalPengeluaran = kasList
    .filter((k) => k.jenis === "Pengeluaran")
    .reduce((acc, curr) => acc + curr.jumlah, 0);
  const saldoKas = totalPemasukan - totalPengeluaran;

  const pendingSurat = suratList.filter((s) => s.status === "Menunggu Verifikasi" || s.status === "Diproses RT").length;

  // Filtered Announcements based on search query
  const filteredPengumuman = pengumumanList.filter(
    (p) =>
      p.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.konten.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.kategori.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get current day name for Ronda
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const todayDayName = days[new Date().getDay()];
  const rondaHariIni = jadwalRonda && jadwalRonda.length > 0
    ? (jadwalRonda.find((r) => r.hari === todayDayName) || jadwalRonda[0])
    : null;

  return (
    <div className="space-y-6 pb-12">
      {/* Hero Header Section */}
      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white border border-slate-800 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Portal Layanan Digital Desa Terpadu</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Selamat Datang di Portal Warga <span className="text-blue-400">Desa Kedunggede</span>
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Akses cepat pengajuan surat digital, profil geografis desa, direktori wilayah RT, RW &amp; Kadus,
              transparansi keuangan kas desa, pengaduan warga, serta agenda kegiatan desa.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 w-full lg:w-auto">
            <button
              onClick={() => setCurrentTab("surat")}
              className="flex-1 lg:flex-none flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-xs transition-all hover:scale-[1.02]"
            >
              <FileText className="w-4 h-4" />
              <span>Buat Surat Digital</span>
            </button>
            <button
              onClick={onOpenTrackModal}
              className="flex-1 lg:flex-none flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold px-4 py-3 rounded-xl transition"
            >
              <Search className="w-4 h-4 text-blue-400" />
              <span>Lacak Surat</span>
            </button>
          </div>
        </div>
      </div>

      {/* Key Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Warga */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs hover:border-slate-300 transition">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-slate-500">Total Warga Desa</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">{totalWarga} <span className="text-xs font-normal text-slate-500">Jiwa</span></h3>
              <p className="text-[11px] text-blue-600 mt-1 flex items-center font-medium">
                <Users className="w-3 h-3 mr-1" />
                {totalKK} Kepala Keluarga (KK)
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Saldo Kas Desa / RT */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs hover:border-slate-300 transition">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-slate-500">Saldo Kas Transparan</p>
              <h3 className="text-xl sm:text-2xl font-bold text-emerald-600 mt-1">
                Rp {saldoKas.toLocaleString("id-ID")}
              </h3>
              <p className="text-[11px] text-slate-500 mt-1 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1 text-emerald-600" />
                Masuk: Rp {(totalPemasukan/1000000).toFixed(1)}M
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Pending Surat */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs hover:border-slate-300 transition">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-slate-500">Pengajuan Surat</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">{pendingSurat} <span className="text-xs font-normal text-slate-500">Proses</span></h3>
              <p className="text-[11px] text-amber-600 mt-1 flex items-center font-medium">
                <FileCheck2 className="w-3 h-3 mr-1" />
                {suratList.filter(s => s.status === 'Disetujui').length} Terbit Bulan Ini
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center">
              <FileCheck2 className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Wilayah RT, RW & Kadus Shortcut */}
        <div 
          onClick={() => setCurrentTab("wilayah")}
          className="bg-blue-50/60 border border-blue-200 rounded-2xl p-4 sm:p-5 shadow-xs hover:border-blue-400 cursor-pointer transition group"
        >
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-bold bg-blue-600 text-white px-2 py-0.5 rounded-full">
                Struktur Desa
              </span>
              <h3 className="text-base font-bold text-slate-900 mt-1 group-hover:text-blue-600 transition">
                Wilayah RT, RW &amp; Kadus
              </h3>
              <p className="text-[11px] text-slate-600 mt-1">
                Direktori pengurus &amp; kontak RT/RW/Dusun.
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center group-hover:scale-105 transition shadow-xs">
              <Compass className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Self-Service Shortcuts Grid */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center">
          <Sparkles className="w-4 h-4 text-blue-600 mr-2" />
          Layanan Cepat Warga Desa (Self-Service)
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {/* Button Geografis */}
          <button
            onClick={() => setCurrentTab("geografis")}
            className="flex flex-col items-center justify-center p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-center transition group"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-2 group-hover:scale-105 transition">
              <MapPin className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-slate-800">Geografis Desa</span>
            <span className="text-[10px] text-slate-500">Peta &amp; Lahan</span>
          </button>

          {/* Button 1 */}
          <button
            onClick={() => setCurrentTab("surat")}
            className="flex flex-col items-center justify-center p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-center transition group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-2 group-hover:scale-105 transition">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-slate-800">Pengajuan Surat</span>
            <span className="text-[10px] text-slate-500">SkTM, Domisili, SKU</span>
          </button>

          {/* Button 2 */}
          <button
            onClick={onOpenTrackModal}
            className="flex flex-col items-center justify-center p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-center transition group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2 group-hover:scale-105 transition">
              <Search className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-slate-800">Lacak Status Surat</span>
            <span className="text-[10px] text-slate-500">Dengan Kode Resi</span>
          </button>

          {/* Button 3 */}
          <button
            onClick={() => setCurrentTab("aspirasi")}
            className="flex flex-col items-center justify-center p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-center transition group"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-2 group-hover:scale-105 transition">
              <MessageSquareWarning className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-slate-800">Lapor Aduan</span>
            <span className="text-[10px] text-slate-500">Fasum & Kebersihan</span>
          </button>

          {/* Button 4 */}
          <button
            onClick={onOpenNewCitizenModal}
            className="flex flex-col items-center justify-center p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-center transition group"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2 group-hover:scale-105 transition">
              <UserPlus className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-slate-800">Daftar Warga Baru</span>
            <span className="text-[10px] text-slate-500">Mutasi / Pindahan</span>
          </button>

          {/* Button 5 */}
          <button
            onClick={() => setCurrentTab("keuangan")}
            className="flex flex-col items-center justify-center p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-center transition group"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-2 group-hover:scale-105 transition">
              <Wallet className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-slate-800">Laporan Kas Desa</span>
            <span className="text-[10px] text-slate-500">Transparansi Iuran</span>
          </button>
        </div>
      </div>

      {/* Main Content Split Section: Announcements vs Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Pengumuman Terbaru */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center">
              <Megaphone className="w-5 h-5 text-amber-500 mr-2" />
              Pengumuman &amp; Berita Desa
            </h3>
            <span className="text-xs text-slate-500">{filteredPengumuman.length} Pengumuman</span>
          </div>

          <div className="space-y-3">
            {filteredPengumuman.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-500 text-xs space-y-2">
                <Megaphone className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="font-bold text-slate-700">Belum Ada Pengumuman</p>
                <p className="text-slate-500 text-[11px]">Pengumuman baru dari pengurus RT akan muncul di sini.</p>
              </div>
            ) : (
              filteredPengumuman.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedAnnouncement(item)}
                  className={`bg-white border rounded-2xl p-4 cursor-pointer hover:border-blue-300 transition shadow-xs ${
                    item.pinned ? "border-amber-300 bg-amber-50/20" : "border-slate-200"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center space-x-2">
                      {item.pinned && (
                        <span className="bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
                          📌 PENTING
                        </span>
                      )}
                      <span className="bg-slate-100 text-slate-600 text-[10px] font-medium px-2 py-0.5 rounded-md">
                        {item.kategori}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {item.tanggal}
                    </span>
                  </div>

                  <h4 className="font-bold text-slate-900 text-sm mb-1 line-clamp-1 hover:text-blue-600 transition">
                    {item.judul}
                  </h4>
                  <p className="text-slate-600 text-xs line-clamp-2 leading-relaxed">
                    {item.konten}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                    <span>Oleh: <strong className="text-slate-700">{item.penulis}</strong></span>
                    <span className="text-blue-600 font-medium flex items-center">
                      Baca Selengkapnya <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right 1 Col: Siskamling & Agenda Highlights */}
        <div className="space-y-5">
          {/* Siskamling / Night Patrol Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center">
                <ShieldAlert className="w-4 h-4 text-emerald-600 mr-2" />
                Jadwal Ronda Malam Ini ({todayDayName})
              </h3>
              <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                Pos Satpam RT 04
              </span>
            </div>

            {rondaHariIni ? (
              <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 mb-3 space-y-2">
                <p className="text-xs text-slate-500 font-medium">Petugas Siskamling:</p>
                <ul className="space-y-1">
                  {rondaHariIni.petugas.map((nama, idx) => (
                    <li key={idx} className="text-xs text-slate-800 flex items-center font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2"></span>
                      {nama}
                    </li>
                  ))}
                </ul>
                <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Koordinator: <strong className="text-slate-800">{rondaHariIni.koordinator}</strong></span>
                  {rondaHariIni.noHpKoordinator && (
                    <a
                      href={`https://wa.me/${rondaHariIni.noHpKoordinator.replace(/^0/, "62")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 hover:underline flex items-center font-medium"
                    >
                      <PhoneCall className="w-3 h-3 mr-1" />
                      Hubungi
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-4 bg-slate-50 text-slate-500 text-xs text-center rounded-xl border border-slate-200 mb-3">
                Belum ada jadwal ronda yang diatur.
              </div>
            )}

            <button
              onClick={() => setCurrentTab("agenda")}
              className="w-full text-center text-xs text-blue-600 font-semibold hover:underline flex items-center justify-center py-1"
            >
              Lihat Jadwal Ronda Lengkap Seminggu &rarr;
            </button>
          </div>

          {/* Agenda Kegiatan RT */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center">
                <Calendar className="w-4 h-4 text-amber-500 mr-2" />
                Agenda Kegiatan Mendatang
              </h3>
            </div>

            <div className="space-y-2.5">
              {agendaList.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-4 bg-slate-50 rounded-xl border border-slate-200">
                  Belum ada agenda kegiatan mendatang.
                </p>
              ) : (
                agendaList.slice(0, 3).map((ag) => (
                  <div key={ag.id} className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800">{ag.judul}</span>
                      <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-200 font-medium px-1.5 py-0.5 rounded">
                        {ag.kategori}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 text-[11px] text-slate-500">
                      <span>📅 {ag.tanggal}</span>
                      <span>⏰ {ag.waktu}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal Detail Pengumuman */}
      {selectedAnnouncement && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative text-slate-900">
            <button
              onClick={() => setSelectedAnnouncement(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-2 mb-3">
              <span className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                {selectedAnnouncement.kategori}
              </span>
              <span className="text-xs text-slate-500">{selectedAnnouncement.tanggal}</span>
            </div>

            <h3 className="text-lg font-bold text-slate-900 mb-3">{selectedAnnouncement.judul}</h3>
            <div className="bg-slate-50 p-4 rounded-xl text-xs text-slate-700 leading-relaxed space-y-2 whitespace-pre-line border border-slate-200">
              {selectedAnnouncement.konten}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500">
              <span>Diterbitkan oleh: <strong className="text-slate-800">{selectedAnnouncement.penulis}</strong></span>
              <button
                onClick={() => setSelectedAnnouncement(null)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-1.5 rounded-xl text-xs font-medium border border-slate-200"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
