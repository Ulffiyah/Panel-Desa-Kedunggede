import React, { useState } from "react";
import {
  ShieldCheck,
  Users,
  FileCheck2,
  Wallet,
  Megaphone,
  CheckCircle2,
  XCircle,
  Clock,
  Plus,
  Search,
  Download,
  PhoneCall,
  Edit2,
  Trash2,
  Send,
  MessageSquareWarning,
  Compass,
  KeyRound,
  Lock,
  AlertCircle,
} from "lucide-react";
import {
  Warga,
  PengajuanSurat,
  TransaksiKas,
  StatusIuranKK,
  Pengumuman,
  AspirasiWarga,
  WilayahRTRW,
} from "../types";

interface AdminPanelProps {
  wargaList: Warga[];
  suratList: PengajuanSurat[];
  kasList: TransaksiKas[];
  iuranKKList: StatusIuranKK[];
  pengumumanList: Pengumuman[];
  aspirasiList: AspirasiWarga[];
  wilayahList: WilayahRTRW[];
  adminPassword?: string;
  onApproveSurat: (id: string, catatanAdmin?: string) => void;
  onRejectSurat: (id: string, catatanAdmin: string) => void;
  onAddKas: (transaksi: Omit<TransaksiKas, "id">) => void;
  onAddPengumuman: (p: Omit<Pengumuman, "id">) => void;
  onRespondAspirasi: (id: string, tanggapan: string, status: AspirasiWarga["status"]) => void;
  onToggleIuranStatus: (noKK: string) => void;
  onOpenNewCitizenModal: () => void;
  onAddWilayah: (data: Omit<WilayahRTRW, "id">) => void;
  onDeleteWilayah: (id: string) => void;
  onChangeAdminPassword?: (newPassword: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  wargaList,
  suratList,
  kasList,
  iuranKKList,
  pengumumanList,
  aspirasiList,
  wilayahList,
  adminPassword = "123456",
  onApproveSurat,
  onRejectSurat,
  onAddKas,
  onAddPengumuman,
  onRespondAspirasi,
  onToggleIuranStatus,
  onOpenNewCitizenModal,
  onAddWilayah,
  onDeleteWilayah,
  onChangeAdminPassword,
}) => {
  const [activeAdminTab, setActiveAdminTab] = useState<
    "surat" | "warga" | "wilayah" | "kas" | "iuran" | "pengumuman" | "aspirasi" | "keamanan"
  >("surat");

  const [searchWarga, setSearchWarga] = useState("");
  const [rejectReason, setRejectReason] = useState("");
  const [selectedSuratForAction, setSelectedSuratForAction] = useState<PengajuanSurat | null>(null);

  // Form Change Admin Password State
  const [currentAdminPass, setCurrentAdminPass] = useState("");
  const [newAdminPass, setNewAdminPass] = useState("");
  const [confirmAdminPass, setConfirmAdminPass] = useState("");
  const [adminPassError, setAdminPassError] = useState("");
  const [adminPassSuccess, setAdminPassSuccess] = useState("");

  // Form Tambah Kas State
  const [jenisKas, setJenisKas] = useState<"Pemasukan" | "Pengeluaran">("Pemasukan");
  const [kategoriKas, setKategoriKas] = useState<any>("Iuran Keamanan");
  const [keteranganKas, setKeteranganKas] = useState("");
  const [jumlahKas, setJumlahKas] = useState("");

  // Form Tambah Pengumuman State
  const [judulPengumuman, setJudulPengumuman] = useState("");
  const [kontenPengumuman, setKontenPengumuman] = useState("");
  const [kategoriPengumuman, setKategoriPengumuman] = useState<any>("Penting");

  // Form Tanggap Aspirasi State
  const [selectedAspirasi, setSelectedAspirasi] = useState<AspirasiWarga | null>(null);
  const [tanggapanText, setTanggapanText] = useState("");

  const pendingSurat = suratList.filter((s) => s.status === "Menunggu Verifikasi" || s.status === "Diproses RT");

  const filteredWarga = wargaList.filter(
    (w) =>
      w.nama.toLowerCase().includes(searchWarga.toLowerCase()) ||
      w.nik.includes(searchWarga) ||
      w.blokNo.toLowerCase().includes(searchWarga.toLowerCase())
  );

  const handleAddKasSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keteranganKas || !jumlahKas) return;

    onAddKas({
      tanggal: new Date().toISOString().split("T")[0],
      jenis: jenisKas,
      kategori: kategoriKas,
      keterangan: keteranganKas,
      jumlah: Number(jumlahKas),
      pencatat: "Pengurus Desa / Bendahara",
    });

    setKeteranganKas("");
    setJumlahKas("");
  };

  const handleAddPengumumanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!judulPengumuman || !kontenPengumuman) return;

    onAddPengumuman({
      judul: judulPengumuman,
      konten: kontenPengumuman,
      kategori: kategoriPengumuman,
      tanggal: new Date().toISOString().split("T")[0],
      penulis: "Pemerintah Desa",
      pinned: kategoriPengumuman === "Penting",
    });

    setJudulPengumuman("");
    setKontenPengumuman("");
  };

  const handleRespondAspirasiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAspirasi || !tanggapanText) return;

    onRespondAspirasi(selectedAspirasi.id, tanggapanText, "Selesai");
    setSelectedAspirasi(null);
    setTanggapanText("");
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner Admin */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 text-slate-900 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-extrabold text-slate-900">Panel Pengurus Desa &amp; RT/RW</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Kelola verifikasi surat digital warga, kelola unit wilayah RT/RW/Kadus, pendataan KK, kas, dan aduan warga.
          </p>
        </div>

        <button
          onClick={onOpenNewCitizenModal}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center space-x-2 shadow-xs transition"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Warga Baru</span>
        </button>
      </div>

      {/* Admin Nav Sub-Tabs */}
      <div className="bg-white border border-slate-200 rounded-2xl p-3 flex flex-wrap gap-2 shadow-xs">
        <button
          onClick={() => setActiveAdminTab("surat")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition ${
            activeAdminTab === "surat"
              ? "bg-blue-600 text-white font-bold shadow-xs"
              : "bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
          }`}
        >
          <FileCheck2 className="w-4 h-4" />
          <span>Verifikasi Surat ({pendingSurat.length})</span>
        </button>

        <button
          onClick={() => setActiveAdminTab("warga")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition ${
            activeAdminTab === "warga"
              ? "bg-blue-600 text-white font-bold shadow-xs"
              : "bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Data Warga ({wargaList.length})</span>
        </button>

        <button
          onClick={() => setActiveAdminTab("wilayah")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition ${
            activeAdminTab === "wilayah"
              ? "bg-blue-600 text-white font-bold shadow-xs"
              : "bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Kelola RT/RW/Kadus ({wilayahList.length})</span>
        </button>

        <button
          onClick={() => setActiveAdminTab("kas")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition ${
            activeAdminTab === "kas"
              ? "bg-blue-600 text-white font-bold shadow-xs"
              : "bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
          }`}
        >
          <Wallet className="w-4 h-4" />
          <span>Catat Kas RT</span>
        </button>

        <button
          onClick={() => setActiveAdminTab("iuran")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition ${
            activeAdminTab === "iuran"
              ? "bg-blue-600 text-white font-bold shadow-xs"
              : "bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Kelola Iuran KK</span>
        </button>

        <button
          onClick={() => setActiveAdminTab("pengumuman")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition ${
            activeAdminTab === "pengumuman"
              ? "bg-blue-600 text-white font-bold shadow-xs"
              : "bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
          }`}
        >
          <Megaphone className="w-4 h-4" />
          <span>Buat Pengumuman</span>
        </button>

        <button
          onClick={() => setActiveAdminTab("aspirasi")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition ${
            activeAdminTab === "aspirasi"
              ? "bg-blue-600 text-white font-bold shadow-xs"
              : "bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
          }`}
        >
          <MessageSquareWarning className="w-4 h-4" />
          <span>Tanggapi Laporan Warga</span>
        </button>

        <button
          onClick={() => setActiveAdminTab("keamanan")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition ${
            activeAdminTab === "keamanan"
              ? "bg-blue-600 text-white font-bold shadow-xs"
              : "bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200"
          }`}
        >
          <KeyRound className="w-4 h-4 text-amber-600" />
          <span>Ganti Password Pengurus</span>
        </button>
      </div>

      {/* TAB 1: VERIFIKASI SURAT */}
      {activeAdminTab === "surat" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center">
            <FileCheck2 className="w-5 h-5 text-blue-600 mr-2" />
            Pengajuan Surat Warga Menunggu Verifikasi ({pendingSurat.length})
          </h3>

          {pendingSurat.length === 0 ? (
            <div className="bg-slate-50 p-8 text-center rounded-xl text-slate-500 text-xs border border-slate-200">
              🎉 Semua pengajuan surat warga telah diproses dan diverifikasi!
            </div>
          ) : (
            <div className="space-y-3">
              {pendingSurat.map((s) => (
                <div key={s.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] bg-amber-50 text-amber-700 font-bold px-2 py-0.5 rounded border border-amber-200">
                        {s.kodeResi}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm mt-1">{s.jenisSurat}</h4>
                      <p className="text-xs text-slate-600">
                        Pemohon: <strong>{s.namaPemohon}</strong> (NIK: {s.nikPemohon}) — Wilayah: {s.rt ? `${s.rt}/${s.rw}` : ''} {s.dusun ? `(${s.dusun})` : ''} — {s.blokNo}
                      </p>
                    </div>
                    <span className="text-xs text-slate-500 font-mono">{s.tanggalPengajuan}</span>
                  </div>

                  <div className="bg-white p-3 rounded-lg text-xs text-slate-700 border border-slate-200">
                    <strong className="text-slate-500 block mb-0.5">Keperluan Surat:</strong>
                    "{s.keperluan}"
                  </div>

                  <div className="flex space-x-2 pt-1">
                    <button
                      onClick={() => onApproveSurat(s.id, "Surat disetujui & nomor terbit otomatis.")}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center space-x-1.5 shadow-xs"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Setujui &amp; Terbitkan Surat</span>
                    </button>
                    <button
                      onClick={() => {
                        setSelectedSuratForAction(s);
                        setRejectReason("");
                      }}
                      className="px-3.5 py-2 bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 font-semibold text-xs rounded-xl flex items-center space-x-1"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Tolak</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: DATA WARGA */}
      {activeAdminTab === "warga" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center">
              <Users className="w-5 h-5 text-blue-600 mr-2" />
              Database Master Warga RT 04 ({wargaList.length} Jiwa)
            </h3>

            <div className="w-full sm:w-64">
              <input
                type="text"
                value={searchWarga}
                onChange={(e) => setSearchWarga(e.target.value)}
                placeholder="Cari Nama / NIK / Blok..."
                className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none rounded-xl px-3 py-2 font-medium"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-3 rounded-l-xl">Nama Warga</th>
                  <th className="p-3">NIK</th>
                  <th className="p-3">No. KK</th>
                  <th className="p-3">Alamat Blok</th>
                  <th className="p-3">Status Resident</th>
                  <th className="p-3 rounded-r-xl">Kontak</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredWarga.map((w) => (
                  <tr key={w.id} className="hover:bg-slate-50 transition">
                    <td className="p-3">
                      <div className="font-bold text-slate-900">{w.nama}</div>
                      {w.statusKepalaKeluarga && (
                        <span className="text-[10px] text-amber-600 font-semibold">★ Kepala Keluarga</span>
                      )}
                    </td>
                    <td className="p-3 font-mono text-slate-500">{w.nik}</td>
                    <td className="p-3 font-mono text-slate-500">{w.noKK}</td>
                    <td className="p-3 text-blue-600 font-semibold">{w.blokNo}</td>
                    <td className="p-3">
                      <span className="bg-white text-slate-700 border border-slate-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                        {w.statusPenghuni}
                      </span>
                    </td>
                    <td className="p-3">
                      <a
                        href={`https://wa.me/${w.noHp.replace(/^0/, "62")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 hover:underline inline-flex items-center font-semibold"
                      >
                        <PhoneCall className="w-3.5 h-3.5 mr-1" />
                        {w.noHp}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2.5: KELOLA WILAYAH RT/RW/KADUS */}
      {activeAdminTab === "wilayah" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center">
                <Compass className="w-5 h-5 text-blue-600 mr-2" />
                Daftar Wilayah RT, RW, dan Kadus ({wilayahList.length} Unit)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Kelola unit struktur organisasi Dusun/Kadus, RW, dan RT beserta kontak pengurusnya
              </p>
            </div>
          </div>

          {/* Form Tambah Wilayah Cepat */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <h4 className="font-bold text-xs text-slate-900 flex items-center">
              <Plus className="w-4 h-4 text-blue-600 mr-1" /> Form Tambah Data RT / RW / Kadus Baru
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const formData = new FormData(form);
                const dusunVal = (formData.get("dusun") as string) || "";
                const namaKadusVal = (formData.get("namaKadus") as string) || "";
                const noHpKadusVal = (formData.get("noHpKadus") as string) || "";
                const rwVal = (formData.get("rw") as string) || "";
                const namaKetuaRWVal = (formData.get("namaKetuaRW") as string) || "";
                const noHpRWVal = (formData.get("noHpRW") as string) || "";
                const rtVal = (formData.get("rt") as string) || "";
                const namaKetuaRTVal = (formData.get("namaKetuaRT") as string) || "";
                const noHpRTVal = (formData.get("noHpRT") as string) || "";
                const ketVal = (formData.get("keterangan") as string) || "";

                if (!dusunVal || !rwVal || !rtVal) return;

                onAddWilayah({
                  dusun: dusunVal.trim(),
                  namaKadus: namaKadusVal.trim(),
                  noHpKadus: noHpKadusVal.trim(),
                  rw: rwVal.trim().toUpperCase().startsWith("RW") ? rwVal.trim() : `RW ${rwVal.trim()}`,
                  namaKetuaRW: namaKetuaRWVal.trim(),
                  noHpRW: noHpRWVal.trim(),
                  rt: rtVal.trim().toUpperCase().startsWith("RT") ? rtVal.trim() : `RT ${rtVal.trim()}`,
                  namaKetuaRT: namaKetuaRTVal.trim(),
                  noHpRT: noHpRTVal.trim(),
                  keterangan: ketVal.trim(),
                });

                form.reset();
              }}
              className="space-y-3 text-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Dusun / Kadus <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="dusun"
                    required
                    placeholder="Contoh: Dusun Krajan / Kadus 1"
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nama Kepala Dusun (Kadus)</label>
                  <input
                    type="text"
                    name="namaKadus"
                    placeholder="Nama Kadus..."
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">No. HP Kadus</label>
                  <input
                    type="text"
                    name="noHpKadus"
                    placeholder="0812..."
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Nomor RW <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="rw"
                    required
                    placeholder="Contoh: RW 08"
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nama Ketua RW</label>
                  <input
                    type="text"
                    name="namaKetuaRW"
                    placeholder="Nama Ketua RW..."
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">No. HP Ketua RW</label>
                  <input
                    type="text"
                    name="noHpRW"
                    placeholder="0821..."
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Nomor RT <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="rt"
                    required
                    placeholder="Contoh: RT 04"
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nama Ketua RT</label>
                  <input
                    type="text"
                    name="namaKetuaRT"
                    placeholder="Nama Ketua RT..."
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">No. HP Ketua RT</label>
                  <input
                    type="text"
                    name="noHpRT"
                    placeholder="0856..."
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Keterangan / Catatan Wilayah</label>
                <input
                  type="text"
                  name="keterangan"
                  placeholder="Contoh: Mencakup Blok A s/d C"
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs"
                >
                  + Tambahkan Wilayah
                </button>
              </div>
            </form>
          </div>

          {/* Table Wilayah List */}
          {wilayahList.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center text-slate-500 text-xs">
              Belum ada data wilayah RT/RW/Kadus. Silakan gunakan form di atas untuk menambahkan.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-3 rounded-l-xl">Dusun / Kadus</th>
                    <th className="p-3">RW</th>
                    <th className="p-3">RT</th>
                    <th className="p-3">Ketua RT</th>
                    <th className="p-3">Ketua RW</th>
                    <th className="p-3">Kadus</th>
                    <th className="p-3 rounded-r-xl text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {wilayahList.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50 transition">
                      <td className="p-3 font-bold text-slate-900">{item.dusun}</td>
                      <td className="p-3 font-semibold text-blue-700">{item.rw}</td>
                      <td className="p-3 font-semibold text-emerald-700">{item.rt}</td>
                      <td className="p-3">
                        <div className="font-semibold text-slate-900">{item.namaKetuaRT || "-"}</div>
                        {item.noHpRT && <div className="text-[10px] text-slate-500">{item.noHpRT}</div>}
                      </td>
                      <td className="p-3">
                        <div className="font-semibold text-slate-900">{item.namaKetuaRW || "-"}</div>
                        {item.noHpRW && <div className="text-[10px] text-slate-500">{item.noHpRW}</div>}
                      </td>
                      <td className="p-3">
                        <div className="font-semibold text-slate-900">{item.namaKadus || "-"}</div>
                        {item.noHpKadus && <div className="text-[10px] text-slate-500">{item.noHpKadus}</div>}
                      </td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => onDeleteWilayah(item.id)}
                          className="text-slate-400 hover:text-rose-600 transition p-1"
                          title="Hapus Wilayah"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: CATAT KAS RT */}
      {activeAdminTab === "kas" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center">
            <Wallet className="w-5 h-5 text-blue-600 mr-2" />
            Pencatatan Transaksi Kas Baru
          </h3>

          <form onSubmit={handleAddKasSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Jenis Transaksi</label>
                <select
                  value={jenisKas}
                  onChange={(e) => setJenisKas(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="Pemasukan">Pemasukan (+)</option>
                  <option value="Pengeluaran">Pengeluaran (-)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Kategori Transaksi</label>
                <select
                  value={kategoriKas}
                  onChange={(e) => setKategoriKas(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="Iuran Keamanan">Iuran Keamanan</option>
                  <option value="Iuran Kebersihan">Iuran Kebersihan</option>
                  <option value="Donasi Warga">Donasi Warga</option>
                  <option value="Operasional Pos Ronda">Operasional Pos Ronda</option>
                  <option value="Perbaikan Lampu Jalan & Fasum">Perbaikan Lampu Jalan &amp; Fasum</option>
                  <option value="Konsumsi Gotong Royong">Konsumsi Gotong Royong</option>
                  <option value="Santunan & Duka Cita">Santunan &amp; Duka Cita</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nominal Jumlah (Rp)</label>
                <input
                  type="number"
                  value={jumlahKas}
                  onChange={(e) => setJumlahKas(e.target.value)}
                  placeholder="Contoh: 150000"
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-mono focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Keterangan Transaksi</label>
              <input
                type="text"
                value={keteranganKas}
                onChange={(e) => setKeteranganKas(e.target.value)}
                placeholder="Jelaskan detail pengeluaran/pemasukan..."
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs"
            >
              Simpan Transaksi Kas
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: KELOLA IURAN KK */}
      {activeAdminTab === "iuran" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center">
            <CheckCircle2 className="w-5 h-5 text-blue-600 mr-2" />
            Update Status Pembayaran Iuran Warga Bulanan
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-3 rounded-l-xl">Kepala Keluarga</th>
                  <th className="p-3">Alamat Blok</th>
                  <th className="p-3">Nominal (Rp)</th>
                  <th className="p-3">Status Iuran Juli</th>
                  <th className="p-3 rounded-r-xl">Aksi Ubah Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {iuranKKList.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition">
                    <td className="p-3 font-bold text-slate-900">{item.namaKepalaKeluarga}</td>
                    <td className="p-3 text-slate-600">{item.blokNo}</td>
                    <td className="p-3 font-mono">Rp {item.nominalPerBulan.toLocaleString("id-ID")}</td>
                    <td className="p-3">
                      {item.statusBulanIni === "Lunas" ? (
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded">
                          Lunas
                        </span>
                      ) : (
                        <span className="bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold px-2 py-0.5 rounded">
                          Belum Bayar
                        </span>
                      )}
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => onToggleIuranStatus(item.noKK)}
                        className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-blue-600 border border-slate-200 rounded-lg text-xs font-semibold"
                      >
                        Tandai {item.statusBulanIni === "Lunas" ? "Belum Bayar" : "Sudah Lunas"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: BUAT PENGUMUMAN */}
      {activeAdminTab === "pengumuman" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center">
            <Megaphone className="w-5 h-5 text-amber-500 mr-2" />
            Terbitkan Pengumuman RT Baru
          </h3>

          <form onSubmit={handleAddPengumumanSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Judul Pengumuman</label>
                <input
                  type="text"
                  value={judulPengumuman}
                  onChange={(e) => setJudulPengumuman(e.target.value)}
                  placeholder="Contoh: Kerja Bakti Minggu Ini"
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Kategori</label>
                <select
                  value={kategoriPengumuman}
                  onChange={(e) => setKategoriPengumuman(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="Penting">Penting (Pinned Top)</option>
                  <option value="Kegiatan">Kegiatan RT</option>
                  <option value="Informasi Umum">Informasi Umum</option>
                  <option value="Duka Cita">Duka Cita</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Isi Pesan Pengumuman</label>
              <textarea
                value={kontenPengumuman}
                onChange={(e) => setKontenPengumuman(e.target.value)}
                placeholder="Tuliskan pengumuman resmi..."
                rows={4}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs"
            >
              Terbitkan Pengumuman
            </button>
          </form>
        </div>
      )}

      {/* TAB 6: TANGGAPI ASPIRASI */}
      {activeAdminTab === "aspirasi" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center">
            <MessageSquareWarning className="w-5 h-5 text-amber-500 mr-2" />
            Tanggapi Laporan &amp; Aduan Masuk ({aspirasiList.length})
          </h3>

          <div className="space-y-3">
            {aspirasiList.map((a) => (
              <div key={a.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="font-bold text-slate-900">{a.judul} ({a.kategori})</span>
                  <span className="text-slate-500">{a.tanggal}</span>
                </div>
                <p className="text-slate-600">{a.deskripsi}</p>

                {a.tanggapanAdmin ? (
                  <p className="text-emerald-700 font-semibold bg-emerald-50 border border-emerald-200 p-2 rounded-lg">
                    ✓ Sudah Ditanggapi: "{a.tanggapanAdmin}"
                  </p>
                ) : (
                  <button
                    onClick={() => setSelectedAspirasi(a)}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-xs"
                  >
                    Tanggapi Laporan Ini
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 8: GANTI PASSWORD PENGURUS */}
      {activeAdminTab === "keamanan" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-xs max-w-xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-amber-50 text-amber-600 border border-amber-200 rounded-xl flex items-center justify-center shrink-0">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Pengaturan Password Pengurus Desa / RT</h3>
              <p className="text-xs text-slate-500">
                Ganti PIN/Password akses panel pengurus untuk mengamankan data warga dan layanan desa.
              </p>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setAdminPassError("");
              setAdminPassSuccess("");

              if (currentAdminPass !== adminPassword) {
                setAdminPassError("Password/PIN Pengurus saat ini tidak cocok.");
                return;
              }

              if (newAdminPass.length < 3) {
                setAdminPassError("Password/PIN Pengurus baru minimal 3 karakter.");
                return;
              }

              if (newAdminPass !== confirmAdminPass) {
                setAdminPassError("Konfirmasi password/PIN baru tidak cocok.");
                return;
              }

              if (onChangeAdminPassword) {
                onChangeAdminPassword(newAdminPass);
              }
              setAdminPassSuccess("Password PIN Pengurus berhasil diperbarui! Gunakan password baru ini untuk verifikasi berikutnya.");
              setCurrentAdminPass("");
              setNewAdminPass("");
              setConfirmAdminPass("");
            }}
            className="space-y-4 text-xs"
          >
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Password / PIN Pengurus Saat Ini <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={currentAdminPass}
                  onChange={(e) => setCurrentAdminPass(e.target.value)}
                  placeholder="Masukkan PIN lama (Default: 123456)..."
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Password / PIN Baru <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={newAdminPass}
                  onChange={(e) => setNewAdminPass(e.target.value)}
                  placeholder="Masukkan PIN / Password baru..."
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Ulangi Password / PIN Baru <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={confirmAdminPass}
                  onChange={(e) => setConfirmAdminPass(e.target.value)}
                  placeholder="Konfirmasi PIN / Password baru..."
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {adminPassError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{adminPassError}</span>
              </div>
            )}

            {adminPassSuccess && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{adminPassSuccess}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Simpan Password Pengurus Baru</span>
            </button>
          </form>
        </div>
      )}
      {selectedSuratForAction && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full space-y-3 text-slate-900 shadow-xl">
            <h4 className="font-bold text-base text-slate-900">Alasan Penolakan Surat</h4>
            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Tulis alasan penolakan (misal: Berkas KTP belum melampirkan foto rumah)..."
              rows={3}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
            ></textarea>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setSelectedSuratForAction(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  onRejectSurat(selectedSuratForAction.id, rejectReason || "Persyaratan belum lengkap.");
                  setSelectedSuratForAction(null);
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs shadow-xs"
              >
                Konfirmasi Tolak Surat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESPOND ASPIRASI MODAL */}
      {selectedAspirasi && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={handleRespondAspirasiSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full space-y-3 text-slate-900 shadow-xl">
            <h4 className="font-bold text-base text-slate-900">Berikan Tanggapan Pengurus RT</h4>
            <p className="text-xs text-slate-500">"{selectedAspirasi.judul}"</p>
            <textarea
              value={tanggapanText}
              onChange={(e) => setTanggapanText(e.target.value)}
              placeholder="Tuliskan tindakan yang dilakukan RT..."
              rows={3}
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
            ></textarea>
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setSelectedAspirasi(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-xs"
              >
                Kirim Tanggapan
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
