import React, { useState } from "react";
import {
  MessageSquareWarning,
  Send,
  CheckCircle2,
  Clock,
  XCircle,
  ShieldAlert,
  UserCheck,
  AlertTriangle,
  Plus,
  Filter,
} from "lucide-react";
import { AspirasiWarga, StatusAspirasi } from "../types";

interface ComplaintsViewProps {
  aspirasiList: AspirasiWarga[];
  onAddAspirasi: (newAspirasi: Omit<AspirasiWarga, "id" | "tanggal" | "status">) => void;
  searchQuery: string;
}

export const ComplaintsView: React.FC<ComplaintsViewProps> = ({
  aspirasiList,
  onAddAspirasi,
  searchQuery,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [namaWarga, setNamaWarga] = useState("");
  const [isAnonim, setIsAnonim] = useState(false);
  const [blokNo, setBlokNo] = useState("");
  const [kategori, setKategori] = useState<AspirasiWarga["kategori"]>("Fasilitas Publik");
  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [statusFilter, setStatusFilter] = useState<"Semua" | StatusAspirasi>("Semua");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul || !deskripsi) return;

    onAddAspirasi({
      namaWarga: isAnonim ? "Anonim" : namaWarga || "Warga Desa",
      blokNo: isAnonim ? undefined : blokNo,
      kategori,
      judul,
      deskripsi,
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowForm(false);
      setJudul("");
      setDeskripsi("");
      setNamaWarga("");
      setBlokNo("");
      setIsAnonim(false);
    }, 2000);
  };

  const filteredList = aspirasiList.filter((item) => {
    const matchStatus = statusFilter === "Semua" || item.status === statusFilter;
    const matchSearch =
      item.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.deskripsi.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.kategori.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
        <div>
          <h3 className="text-lg font-bold text-slate-900 flex items-center">
            <MessageSquareWarning className="w-5 h-5 text-amber-500 mr-2" />
            Layanan Laporan &amp; Aspirasi Warga Desa
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Sampaikan keluhan fasilitas umum, keamanan, kebersihan, atau masukan pembangunan lingkungan.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center space-x-2 shadow-xs transition"
        >
          <Plus className="w-4 h-4" />
          <span>{showForm ? "Tutup Form Laporan" : "Buat Laporan / Aduan Baru"}</span>
        </button>
      </div>

      {/* SUCCESS BANNER */}
      {submitted && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-emerald-800 text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>Laporan / Aspirasi Anda berhasil dikirim ke Pengurus RT!</span>
        </div>
      )}

      {/* FORM SPAN FORM INPUT */}
      {showForm && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
          <h4 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
            Form Laporan &amp; Aspirasi Warga RT 04
          </h4>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kategori Laporan <span className="text-rose-500">*</span>
                </label>
                <select
                  value={kategori}
                  onChange={(e) => setKategori(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="Fasilitas Publik">Fasilitas Publik (Lampu Jalan, Parit, Jalan Gang)</option>
                  <option value="Kebersihan">Kebersihan &amp; Sampah</option>
                  <option value="Keamanan">Keamanan &amp; Siskamling</option>
                  <option value="Kebisingan / Ketertiban">Kebisingan / Ketertiban Lingkungan</option>
                  <option value="Lainnya">Saran &amp; Aspirasi Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Pengirim Laporan
                </label>
                <div className="flex items-center space-x-3 pt-1">
                  <label className="text-xs text-slate-700 flex items-center space-x-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isAnonim}
                      onChange={(e) => setIsAnonim(e.target.checked)}
                      className="rounded border-slate-300 bg-slate-50 text-blue-600"
                    />
                    <span>Kirim sebagai Anonim (Rahasia)</span>
                  </label>
                </div>
              </div>
            </div>

            {!isAnonim && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Warga</label>
                  <input
                    type="text"
                    value={namaWarga}
                    onChange={(e) => setNamaWarga(e.target.value)}
                    placeholder="Nama Anda (opsional)"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Alamat Blok / No Rumah</label>
                  <input
                    type="text"
                    value={blokNo}
                    onChange={(e) => setBlokNo(e.target.value)}
                    placeholder="Contoh: Blok B No. 12"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Judul Laporan / Aduan <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                placeholder="Ringkasan singkat masalah (misal: Lampu Gang 3 Mati)"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Detail Deskripsi Masalah <span className="text-rose-500">*</span>
              </label>
              <textarea
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                placeholder="Tuliskan lokasi tepatnya dan penjelasan singkat agar Pengurus RT mudah menindaklanjuti..."
                rows={3}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
              ></textarea>
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl text-xs font-semibold border border-slate-200"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center space-x-1.5 shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Kirim Laporan</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* FEED ASPIRASI */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h4 className="text-sm font-bold text-slate-900">Daftar Laporan &amp; Aspirasi Warga ({filteredList.length})</h4>

          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-500 font-medium">Filter Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-2.5 py-1 text-xs focus:bg-white focus:border-blue-500 focus:outline-none font-medium"
            >
              <option value="Semua">Semua Status</option>
              <option value="Menunggu">Menunggu</option>
              <option value="Diproses">Sedang Diproses RT</option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>
        </div>

        <div className="space-y-3">
          {filteredList.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center text-slate-500 text-xs">
              <MessageSquareWarning className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="font-bold text-slate-700">Belum Ada Laporan atau Aspirasi</p>
              <p className="text-slate-500 text-[11px] mt-1">Laporan dan masukan dari warga RT 04 akan ditampilkan di sini.</p>
            </div>
          ) : (
            filteredList.map((item) => (
              <div key={item.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="bg-white text-slate-700 text-[10px] font-semibold px-2 py-0.5 rounded border border-slate-200">
                      {item.kategori}
                    </span>
                    <span className="text-xs font-bold text-slate-900">{item.namaWarga}</span>
                    {item.blokNo && <span className="text-[11px] text-slate-500">({item.blokNo})</span>}
                  </div>

                  <div>
                    {item.status === "Selesai" && (
                      <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-full inline-flex items-center">
                        <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-600" /> Selesai
                      </span>
                    )}
                    {item.status === "Diproses" && (
                      <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-full inline-flex items-center">
                        <Clock className="w-3 h-3 mr-1 text-blue-600" /> Diproses RT
                      </span>
                    )}
                    {item.status === "Menunggu" && (
                      <span className="bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold px-2 py-0.5 rounded-full inline-flex items-center">
                        <Clock className="w-3 h-3 mr-1 text-amber-600" /> Menunggu
                      </span>
                    )}
                  </div>
                </div>

                <h5 className="font-bold text-slate-900 text-xs">{item.judul}</h5>
                <p className="text-xs text-slate-600 leading-relaxed bg-white p-3 rounded-lg border border-slate-200">
                  {item.deskripsi}
                </p>

                {/* Tanggapan RT */}
                {item.tanggapanAdmin && (
                  <div className="mt-2 bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-xs text-emerald-900 space-y-1">
                    <span className="font-bold text-emerald-800 flex items-center text-[11px]">
                      <UserCheck className="w-3.5 h-3.5 mr-1 text-emerald-600" /> Tanggapan Pengurus RT ({item.tanggalTanggapan || "Terbaru"}):
                    </span>
                    <p className="text-emerald-900 leading-relaxed">{item.tanggapanAdmin}</p>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
