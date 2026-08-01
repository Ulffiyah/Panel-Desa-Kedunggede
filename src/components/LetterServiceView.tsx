import React, { useState } from "react";
import {
  FileText,
  Search,
  CheckCircle2,
  Clock,
  XCircle,
  QrCode,
  Printer,
  Copy,
  Check,
  Send,
  AlertCircle,
  FileCheck,
  Sparkles,
} from "lucide-react";
import { JenisSurat, PengajuanSurat, Warga, WilayahRTRW } from "../types";

interface LetterServiceViewProps {
  suratList: PengajuanSurat[];
  wargaList: Warga[];
  wilayahList?: WilayahRTRW[];
  onAddSuratRequest: (newSurat: Omit<PengajuanSurat, "id" | "kodeResi" | "tanggalPengajuan" | "status">) => string;
}

export const LetterServiceView: React.FC<LetterServiceViewProps> = ({
  suratList,
  wargaList,
  wilayahList = [],
  onAddSuratRequest,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<"form" | "lacak" | "preview">("form");
  
  // Form State
  const [jenisSurat, setJenisSurat] = useState<JenisSurat>("Surat Keterangan Domisili");
  const [nikPemohon, setNikPemohon] = useState("");
  const [namaPemohon, setNamaPemohon] = useState("");
  const [noKK, setNoKK] = useState("");
  const [rt, setRt] = useState("");
  const [rw, setRw] = useState("");
  const [dusun, setDusun] = useState("");
  const [blokNo, setBlokNo] = useState("");
  const [noHp, setNoHp] = useState("");
  const [keperluan, setKeperluan] = useState("");

  const [submittedResi, setSubmittedResi] = useState<string | null>(null);
  const [copiedResi, setCopiedResi] = useState(false);

  // Track State
  const [trackQuery, setTrackQuery] = useState("");
  const [trackedResult, setTrackedResult] = useState<PengajuanSurat | null>(null);
  const [trackSearched, setTrackSearched] = useState(false);

  // Selected Surat for Official Preview & Print
  const [selectedSuratForPreview, setSelectedSuratForPreview] = useState<PengajuanSurat | null>(null);

  // Auto-fill form when typing existing NIK
  const handleNikChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setNikPemohon(val);
    if (val.length >= 10) {
      const matched = wargaList.find((w) => w.nik === val);
      if (matched) {
        setNamaPemohon(matched.nama);
        setNoKK(matched.noKK);
        setBlokNo(matched.blokNo);
        setNoHp(matched.noHp);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!namaPemohon || !nikPemohon || !keperluan) return;

    const resi = onAddSuratRequest({
      jenisSurat,
      nikPemohon,
      namaPemohon,
      noKK,
      rt: rt.trim(),
      rw: rw.trim(),
      dusun: dusun.trim(),
      blokNo,
      noHp,
      keperluan,
    });

    setSubmittedResi(resi);
    // Reset Form
    setJenisSurat("Surat Keterangan Domisili");
    setNikPemohon("");
    setNamaPemohon("");
    setNoKK("");
    setRt("");
    setRw("");
    setDusun("");
    setBlokNo("");
    setNoHp("");
    setKeperluan("");
  };

  const handleTrackSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackSearched(true);
    if (!trackQuery.trim()) {
      setTrackedResult(null);
      return;
    }
    const found = suratList.find(
      (s) =>
        s.kodeResi.toLowerCase() === trackQuery.trim().toLowerCase() ||
        s.nikPemohon === trackQuery.trim()
    );
    setTrackedResult(found || null);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedResi(true);
    setTimeout(() => setCopiedResi(false), 2000);
  };

  const handlePrintSurat = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Sub-Header Tabs */}
      <div className="bg-white border border-slate-200 rounded-2xl p-3 flex flex-wrap gap-2 items-center justify-between shadow-xs">
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveSubTab("form")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition ${
              activeSubTab === "form"
                ? "bg-blue-600 text-white font-bold shadow-xs"
                : "bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Form Buat Surat</span>
          </button>

          <button
            onClick={() => setActiveSubTab("lacak")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition ${
              activeSubTab === "lacak"
                ? "bg-blue-600 text-white font-bold shadow-xs"
                : "bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Lacak Status Pengajuan</span>
          </button>
        </div>

        <span className="text-xs text-slate-500 hidden sm:inline px-3 font-medium">
          Status Layanan: <strong className="text-emerald-600 font-bold">Aktif Digital 24 Jam</strong>
        </span>
      </div>

      {/* SUCCESS SUBMISSION RESI ALERT */}
      {submittedResi && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-emerald-900 shadow-xs space-y-3 relative">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 shadow-xs">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Pengajuan Surat Berhasil Dikirim!</h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Surat Anda telah terdaftar dan siap diverifikasi oleh Pengurus RT.
              </p>
            </div>
          </div>

          <div className="bg-white border border-emerald-200 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
            <div>
              <p className="text-xs text-slate-500">Kode Resi Lacak Pengajuan Anda:</p>
              <p className="text-xl font-mono font-bold text-blue-600 tracking-wider">
                {submittedResi}
              </p>
            </div>
            <button
              onClick={() => copyToClipboard(submittedResi)}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center space-x-2 transition shadow-xs"
            >
              {copiedResi ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedResi ? "Tersalin!" : "Salin Kode Resi"}</span>
            </button>
          </div>

          <p className="text-xs text-slate-500">
            Simpan kode resi di atas untuk melacak perkembangan verifikasi surat melalui tab "Lacak Status Pengajuan".
          </p>
        </div>
      )}

      {/* TAB 1: FORM BUAT SURAT */}
      {activeSubTab === "form" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Form (7 Cols) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xs">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center">
                <FileText className="w-5 h-5 text-blue-600 mr-2" />
                Form Pengajuan Surat Pengantar Digital
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Isi data dengan lengkap. NIK terdaftar akan otomatis terisi data alamatnya.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Jenis Surat */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Pilih Jenis Surat Pengantar <span className="text-rose-500">*</span>
                </label>
                <select
                  value={jenisSurat}
                  onChange={(e) => setJenisSurat(e.target.value as JenisSurat)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white font-medium"
                >
                  <option value="Surat Keterangan Domisili">Surat Keterangan Domisili</option>
                  <option value="Surat Keterangan Tidak Mampu (SkTM)">Surat Keterangan Tidak Mampu (SkTM)</option>
                  <option value="Surat Keterangan Usaha (SKU)">Surat Keterangan Usaha (SKU)</option>
                  <option value="Surat Pengantar Nikah">Surat Pengantar Nikah</option>
                  <option value="Surat Pengantar SKCK">Surat Pengantar SKCK</option>
                  <option value="Surat Keterangan Kelahiran / Kematian">Surat Keterangan Kelahiran / Kematian</option>
                  <option value="Surat Pengantar Pindah Tempat">Surat Pengantar Pindah Tempat</option>
                </select>
              </div>

              {/* NIK & Nama Pemohon */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    NIK Pemohon <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={nikPemohon}
                    onChange={handleNikChange}
                    placeholder="16 Digit NIK sesuai KTP"
                    maxLength={16}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nama Lengkap Pemohon <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={namaPemohon}
                    onChange={(e) => setNamaPemohon(e.target.value)}
                    placeholder="Nama lengkap sesuai KTP"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                  />
                </div>
              </div>

              {/* No KK & Blok/No Rumah */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nomor KK (Kartu Keluarga)
                  </label>
                  <input
                    type="text"
                    value={noKK}
                    onChange={(e) => setNoKK(e.target.value)}
                    placeholder="16 Digit No. KK"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Alamat / Jalan &amp; No. Rumah <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={blokNo}
                    onChange={(e) => setBlokNo(e.target.value)}
                    placeholder="Contoh: Jl. Merdeka No. 12 / Blok A"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                  />
                </div>
              </div>

              {/* Wilayah RT, RW, Dusun / Kadus */}
              <div className="space-y-2 border-t border-b border-slate-100 py-3 my-1">
                <label className="block text-xs font-bold text-slate-800">
                  Wilayah Domisili (RT, RW, Kadus / Dusun) <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Nomor RT <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={rt}
                      onChange={(e) => setRt(e.target.value)}
                      placeholder="Contoh: RT 01 / RT 04"
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Nomor RW <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={rw}
                      onChange={(e) => setRw(e.target.value)}
                      placeholder="Contoh: RW 08 / RW 02"
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Dusun / Kadus
                    </label>
                    <input
                      type="text"
                      value={dusun}
                      onChange={(e) => setDusun(e.target.value)}
                      placeholder="Contoh: Dusun Krajan / Kadus 1"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white font-medium"
                    />
                  </div>
                </div>

                {/* Quick Select from Registered Wilayah */}
                {wilayahList.length > 0 && (
                  <div className="pt-1">
                    <span className="text-[10px] text-slate-500 font-medium block mb-1">
                      Atau pilih dari wilayah desa yang terdaftar:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {wilayahList.map((w) => (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => {
                            setRt(w.rt);
                            setRw(w.rw);
                            setDusun(w.dusun);
                          }}
                          className="px-2.5 py-1 bg-white border border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-700 rounded-lg text-[11px] font-semibold transition"
                        >
                          {w.rt} / {w.rw} ({w.dusun})
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* No HP */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nomor HP / WhatsApp Pemohon
                </label>
                <input
                  type="text"
                  value={noHp}
                  onChange={(e) => setNoHp(e.target.value)}
                  placeholder="Contoh: 081234567890"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>

              {/* Keperluan */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Maksud / Keperluan Permohonan Surat <span className="text-rose-500">*</span>
                </label>
                <textarea
                  value={keperluan}
                  onChange={(e) => setKeperluan(e.target.value)}
                  placeholder="Jelaskan secara singkat keperluan surat ini (misal: Syarat Beasiswa, Pembukaan Rekening Bank, dll)"
                  rows={3}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-xs transition"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Pengajuan Surat Sekarang</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Live Document Preview (5 Cols) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center">
                <Sparkles className="w-4 h-4 text-blue-600 mr-1.5" />
                Live Preview Kop Surat Digital
              </h4>
              <span className="text-[10px] bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded border border-blue-200">
                Format Resmi Desa
              </span>
            </div>

            {/* Simulated Paper Document */}
            <div className="bg-slate-50 text-slate-900 rounded-xl p-6 shadow-xs text-[10px] space-y-3 font-serif border border-slate-200 relative overflow-hidden">
              {/* Kop Surat */}
              <div className="text-center border-b-2 border-slate-900 pb-2 space-y-0.5">
                <h2 className="font-bold text-[10px] tracking-wider uppercase text-slate-800">PEMERINTAH KABUPATEN BANYUMAS • KECAMATAN LUMBIR</h2>
                <h3 className="font-bold text-xs tracking-wider uppercase text-blue-900">
                  PEMERINTAH DESA KEDUNGGEDE
                </h3>
                <p className="text-[9px] font-sans text-slate-600">
                  {rt ? `${rt} / ${rw || "RW --"}` : "KANTOR KEPALA DESA & PELAYANAN WARGA"} {dusun ? `- ${dusun}` : ""} • Jl. Raya Utama Lumbir No. 01
                </p>
              </div>

              {/* Title Surat */}
              <div className="text-center pt-1">
                <h4 className="font-bold text-xs underline uppercase tracking-wide">
                  {jenisSurat || "SURAT PENGANTAR"}
                </h4>
                <p className="text-[9px] font-sans text-slate-500 mt-0.5">
                  Nomor: 470/XX/PEM-DESA/VII/2026
                </p>
              </div>

              {/* Content Body */}
              <div className="space-y-1.5 font-sans leading-relaxed text-[9.5px]">
                <p>Yang bertanda tangan di bawah ini Kepala Desa / Pengurus Wilayah menerangkan bahwa:</p>
                <div className="pl-3 space-y-0.5 font-mono text-[9px] text-slate-800">
                  <p>Nama Pemohon : <strong>{namaPemohon || "[Nama Pemohon]"}</strong></p>
                  <p>NIK           : {nikPemohon || "[320104xxxxxxxxxx]"}</p>
                  <p>Wilayah RT/RW : {rt || "RT --"} / {rw || "RW --"} {dusun ? `(${dusun})` : ""}</p>
                  <p>Alamat / Rumah: {blokNo || "[Alamat / No. Rumah]"}</p>
                </div>
                <p>
                  Adalah benar warga {rt ? `${rt} / ${rw}` : "wilayah"} {dusun ? `(${dusun})` : ""} Desa Smart Village yang mengajukan permohonan surat ini untuk keperluan:
                </p>
                <p className="italic bg-white p-1.5 rounded border border-slate-200 font-sans text-[9px]">
                  "{keperluan || "Menjelaskan keperluan pengajuan surat warga"}"
                </p>
              </div>

              {/* Signature & QR Section */}
              <div className="pt-3 flex justify-between items-end border-t border-slate-200">
                <div className="text-center space-y-1">
                  <div className="w-12 h-12 bg-white border border-slate-300 rounded flex items-center justify-center mx-auto text-slate-700">
                    <QrCode className="w-9 h-9" />
                  </div>
                  <p className="text-[8px] font-sans text-slate-500">QR Verifikasi Digital</p>
                </div>

                <div className="text-right space-y-0.5 font-sans">
                  <p>Smart Village, 26 Juli 2026</p>
                  <p className="font-semibold">Kepala Desa / Pengurus {rt ? `${rt}` : "Wilayah"}</p>
                  <div className="h-8 flex items-center justify-end text-blue-800 font-serif italic text-[10px]">
                    [Tanda Tangan Digital]
                  </div>
                  <p className="font-bold underline">H. Sastro Wijaya, S.IP</p>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 text-center">
              💡 Surat yang disetujui Pengurus RT akan diterbitkan dengan Nomor Surat Resmi &amp; QR Code Verifikasi.
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: LACAK STATUS PENGAJUAN */}
      {activeSubTab === "lacak" && (
        <div className="space-y-6 max-w-3xl mx-auto">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-4 shadow-xs">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 border border-blue-200 rounded-2xl flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Lacak Status Pengajuan Surat Warga</h3>
              <p className="text-xs text-slate-500 mt-1">
                Masukkan Kode Resi (Contoh: <code className="text-blue-600 font-bold bg-blue-50 px-1 py-0.5 rounded">SRT-202607-001</code>) atau NIK Pemohon
              </p>
            </div>

            <form onSubmit={handleTrackSearch} className="flex gap-2 max-w-md mx-auto">
              <input
                type="text"
                value={trackQuery}
                onChange={(e) => setTrackQuery(e.target.value)}
                placeholder="Masukkan Kode Resi / NIK..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none font-mono"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition"
              >
                Cari Surat
              </button>
            </form>
          </div>

          {/* Search Result */}
          {trackSearched && (
            <div>
              {trackedResult ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between border-b border-slate-100 pb-4 gap-2">
                    <div>
                      <span className="text-xs text-slate-500">Kode Resi:</span>
                      <h4 className="text-lg font-bold font-mono text-blue-600">
                        {trackedResult.kodeResi}
                      </h4>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-500">Status Surat:</span>
                      <div>
                        {trackedResult.status === "Disetujui" && (
                          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-3 py-1 rounded-full inline-flex items-center">
                            <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                            Disetujui (Siap Cetak)
                          </span>
                        )}
                        {trackedResult.status === "Diproses RT" && (
                          <span className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold px-3 py-1 rounded-full inline-flex items-center">
                            <Clock className="w-3.5 h-3.5 mr-1 text-blue-600" />
                            Sedang Diproses RT
                          </span>
                        )}
                        {trackedResult.status === "Menunggu Verifikasi" && (
                          <span className="bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold px-3 py-1 rounded-full inline-flex items-center">
                            <Clock className="w-3.5 h-3.5 mr-1 text-amber-600" />
                            Menunggu Verifikasi RT
                          </span>
                        )}
                        {trackedResult.status === "Ditolak" && (
                          <span className="bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold px-3 py-1 rounded-full inline-flex items-center">
                            <XCircle className="w-3.5 h-3.5 mr-1 text-rose-600" />
                            Pengajuan Ditolak
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Timeline Status */}
                  <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Progres Verifikasi Digital:
                    </h5>
                    <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                      <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold">
                        1. Pengajuan Dikirim
                      </div>
                      <div
                        className={`p-2 rounded-lg border font-semibold ${
                          trackedResult.status === "Diproses RT" || trackedResult.status === "Disetujui"
                            ? "bg-emerald-50 border-emerald-200 text-emerald-700 font-bold"
                            : "bg-white border-slate-200 text-slate-400"
                        }`}
                      >
                        2. Verifikasi Berkas
                      </div>
                      <div
                        className={`p-2 rounded-lg border font-semibold ${
                          trackedResult.status === "Disetujui"
                            ? "bg-emerald-600 text-white font-bold"
                            : "bg-white border-slate-200 text-slate-400"
                        }`}
                      >
                        3. Surat Terbit &amp; QR
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <span className="text-slate-500 block mb-0.5">Pemohon:</span>
                      <p className="font-bold text-slate-900">{trackedResult.namaPemohon}</p>
                      <p className="text-slate-600 font-mono text-[11px]">NIK: {trackedResult.nikPemohon}</p>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <span className="text-slate-500 block mb-0.5">Jenis Surat:</span>
                      <p className="font-bold text-blue-600">{trackedResult.jenisSurat}</p>
                      <p className="text-slate-600 text-[11px]">Tgl Pengajuan: {trackedResult.tanggalPengajuan}</p>
                    </div>
                  </div>

                  {trackedResult.catatanAdmin && (
                    <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-xs text-amber-900">
                      <strong className="text-amber-800 block mb-1">Catatan Pengurus RT:</strong>
                      {trackedResult.catatanAdmin}
                    </div>
                  )}

                  {/* Print Action if Approved */}
                  {trackedResult.status === "Disetujui" && (
                    <div className="pt-2">
                      <button
                        onClick={() => setSelectedSuratForPreview(trackedResult)}
                        className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-xs transition"
                      >
                        <Printer className="w-4 h-4" />
                        <span>Buka &amp; Cetak Surat Resmi (A4)</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-500 space-y-2 shadow-xs">
                  <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
                  <p className="text-sm font-semibold text-slate-900">Data Pengajuan Surat Tidak Ditemukan</p>
                  <p className="text-xs">
                    Pastikan Kode Resi atau NIK yang Anda masukkan sudah benar.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* MODAL PRINT SURAT RESMI (OFFICIAL A4 PRINT VIEW) */}
      {selectedSuratForPreview && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl p-6 shadow-2xl space-y-4 text-slate-900 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center">
                <FileCheck className="w-4 h-4 text-blue-600 mr-2" />
                Cetak Surat Resmi Desa &amp; Wilayah
              </h3>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handlePrintSurat}
                  className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center space-x-1.5 shadow-xs"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak Surat</span>
                </button>
                <button
                  onClick={() => setSelectedSuratForPreview(null)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl border border-slate-200"
                >
                  Tutup
                </button>
              </div>
            </div>

            {/* Printable Area */}
            <div id="printable-surat" className="bg-white text-slate-900 p-8 sm:p-12 rounded-xl shadow-inner font-serif space-y-5 border border-slate-300">
              {/* Kop Surat Header */}
              <div className="text-center border-b-4 border-double border-slate-900 pb-3">
                <h3 className="font-bold text-xs sm:text-sm tracking-widest uppercase text-slate-800">PEMERINTAH KABUPATEN BANYUMAS</h3>
                <h2 className="font-bold text-sm sm:text-base tracking-widest uppercase text-slate-900">KECAMATAN LUMBIR</h2>
                <h1 className="font-extrabold text-lg sm:text-2xl tracking-widest uppercase text-emerald-900">
                  PEMERINTAH DESA KEDUNGGEDE
                </h1>
                <p className="text-xs font-sans text-slate-700 mt-1">
                  Sekretariat: Jl. Raya Utama Lumbir No. 01, Desa Kedunggede, Kec. Lumbir, Kab. Banyumas 53177
                </p>
              </div>

              {/* Title Surat */}
              <div className="text-center pt-2 space-y-1">
                <h3 className="font-bold text-base underline uppercase tracking-wide">
                  {selectedSuratForPreview.jenisSurat}
                </h3>
                <p className="text-xs font-sans text-slate-600">
                  Nomor: {selectedSuratForPreview.nomorSuratResmi || "470/01/PEM-DESA/VII/2026"}
                </p>
              </div>

              {/* Body */}
              <div className="space-y-3 font-sans text-xs leading-relaxed text-slate-800">
                <p>
                  Yang bertanda tangan di bawah ini, Kepala Desa / Pemerintah Desa Smart Village &amp; Pengurus Wilayah,
                  dengan ini menerangkan bahwa:
                </p>

                <div className="pl-6 space-y-1 font-mono text-xs text-slate-900 py-1">
                  <p className="flex">
                    <span className="w-36 font-semibold">Nama Lengkap</span>: {selectedSuratForPreview.namaPemohon}
                  </p>
                  <p className="flex">
                    <span className="w-36 font-semibold">NIK</span>: {selectedSuratForPreview.nikPemohon}
                  </p>
                  <p className="flex">
                    <span className="w-36 font-semibold">No. Kartu Keluarga</span>: {selectedSuratForPreview.noKK || "-"}
                  </p>
                  <p className="flex">
                    <span className="w-36 font-semibold">Wilayah RT / RW</span>: {selectedSuratForPreview.rt ? `${selectedSuratForPreview.rt} / ${selectedSuratForPreview.rw || "-"}` : "Wilayah Desa"} {selectedSuratForPreview.dusun ? `(${selectedSuratForPreview.dusun})` : ""}
                  </p>
                  <p className="flex">
                    <span className="w-36 font-semibold">Alamat / Rumah</span>: {selectedSuratForPreview.blokNo}
                  </p>
                </div>

                <p>
                  Bahwa nama tersebut di atas adalah benar warga yang terdaftar berdomisili di {selectedSuratForPreview.rt ? `${selectedSuratForPreview.rt} / ${selectedSuratForPreview.rw || "-"}` : "wilayah"} {selectedSuratForPreview.dusun ? `(${selectedSuratForPreview.dusun})` : "Desa Smart Village"}
                  dan surat keterangan ini diberikan untuk keperluan:
                </p>

                <div className="p-3 bg-slate-50 border border-slate-300 rounded font-semibold text-slate-900">
                  "{selectedSuratForPreview.keperluan}"
                </div>

                <p>
                  Demikian Surat Keterangan ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya.
                </p>
              </div>

              {/* Footer Signatures & Authenticity QR */}
              <div className="pt-8 flex justify-between items-end border-t border-slate-300">
                <div className="text-center space-y-1">
                  <div className="p-1 border border-slate-400 bg-white inline-block rounded">
                    <QrCode className="w-16 h-16 text-slate-900" />
                  </div>
                  <p className="text-[10px] font-sans text-slate-500 font-mono">
                    Kode Resi: {selectedSuratForPreview.kodeResi}
                  </p>
                  <p className="text-[9px] font-sans text-emerald-700 font-bold">
                    ✓ Otentikasi Digital Portal Desa
                  </p>
                </div>

                <div className="text-center space-y-1 font-sans text-xs">
                  <p>Smart Village, {selectedSuratForPreview.tanggalDisetujui || "26 Juli 2026"}</p>
                  <p className="font-bold">Kepala Desa / Pengurus {selectedSuratForPreview.rt ? `${selectedSuratForPreview.rt} / ${selectedSuratForPreview.rw || "RW"}` : "Wilayah"}</p>
                  <div className="h-16 flex items-center justify-center italic text-emerald-800 font-serif font-bold text-sm">
                    [Tanda Tangan &amp; Stempel Digital Desa]
                  </div>
                  <p className="font-bold underline text-sm">H. Sastro Wijaya, S.IP</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
