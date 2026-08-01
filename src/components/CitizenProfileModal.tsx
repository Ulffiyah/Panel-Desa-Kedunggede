import React, { useState } from "react";
import { User, KeyRound, Save, Lock, CheckCircle2, AlertCircle, X, ShieldCheck, FileText, MapPin, Building } from "lucide-react";
import { Warga, PengajuanSurat } from "../types";

interface CitizenProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  citizen: Warga;
  suratList: PengajuanSurat[];
  onUpdateCitizen: (updated: Warga) => void;
  onChangeCitizenPassword: (citizenId: string, newPass: string) => void;
}

export const CitizenProfileModal: React.FC<CitizenProfileModalProps> = ({
  isOpen,
  onClose,
  citizen,
  suratList,
  onUpdateCitizen,
  onChangeCitizenPassword,
}) => {
  const [activeTab, setActiveTab] = useState<"profil" | "password" | "surat">("profil");

  // Profil Form States
  const [nama, setNama] = useState(citizen.nama || "");
  const [nik, setNik] = useState(citizen.nik || "");
  const [noKK, setNoKK] = useState(citizen.noKK || "");
  const [noHp, setNoHp] = useState(citizen.noHp || "");
  const [email, setEmail] = useState(citizen.email || "");
  const [tempatLahir, setTempatLahir] = useState(citizen.tempatLahir || "Banyumas");
  const [tanggalLahir, setTanggalLahir] = useState(citizen.tanggalLahir || "");
  const [jenisKelamin, setJenisKelamin] = useState<"Laki-laki" | "Perempuan">(
    citizen.jenisKelamin || "Laki-laki"
  );
  const [agama, setAgama] = useState(citizen.agama || "Islam");
  const [statusPerkawinan, setStatusPerkawinan] = useState(citizen.statusPerkawinan || "Kawin");
  const [pekerjaan, setPekerjaan] = useState(citizen.pekerjaan || "");
  const [blokNo, setBlokNo] = useState(citizen.blokNo || "");
  const [dusun, setDusun] = useState(citizen.dusun || "Dusun 1 Krajan");
  const [rt, setRt] = useState(citizen.rt || "RT 01");
  const [rw, setRw] = useState(citizen.rw || "RW 02");
  const [statusPenghuni, setStatusPenghuni] = useState<"Tetap" | "Kontrak" | "Kost">(
    citizen.statusPenghuni || "Tetap"
  );
  const [profileSuccessMsg, setProfileSuccessMsg] = useState("");

  // Password Form States
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [passError, setPassError] = useState("");
  const [passSuccess, setPassSuccess] = useState("");

  if (!isOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccessMsg("");

    const updatedData: Warga = {
      ...citizen,
      nama: nama.trim(),
      nik: nik.trim(),
      noKK: noKK.trim(),
      noHp: noHp.trim(),
      email: email.trim(),
      tempatLahir: tempatLahir.trim(),
      tanggalLahir: tanggalLahir,
      jenisKelamin,
      agama: agama.trim(),
      statusPerkawinan: statusPerkawinan.trim(),
      pekerjaan: pekerjaan.trim(),
      blokNo: blokNo.trim(),
      dusun: dusun.trim(),
      rt: rt.trim(),
      rw: rw.trim(),
      statusPenghuni,
    };

    onUpdateCitizen(updatedData);
    setProfileSuccessMsg("Data profil kependudukan Anda berhasil diperbarui!");
    setTimeout(() => setProfileSuccessMsg(""), 4000);
  };

  const handleChangePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPassError("");
    setPassSuccess("");

    const actualCurrent = citizen.password || "123";
    if (currentPass !== actualCurrent) {
      setPassError("Password saat ini salah.");
      return;
    }

    if (newPass.length < 3) {
      setPassError("Password baru minimal 3 karakter.");
      return;
    }

    if (newPass !== confirmPass) {
      setPassError("Konfirmasi password baru tidak cocok.");
      return;
    }

    onChangeCitizenPassword(citizen.id, newPass);
    setPassSuccess("Password akun warga berhasil diperbarui! Silakan gunakan password baru ini untuk login berikutnya.");
    setCurrentPass("");
    setNewPass("");
    setConfirmPass("");
  };

  const mySuratList = suratList.filter((s) => s.nikPemohon === citizen.nik);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl p-6 sm:p-8 shadow-2xl relative text-slate-900 my-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* User Badge Top Banner */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-md shrink-0">
            <User className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Warga Terverifikasi
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">{citizen.nama}</h3>
            <p className="text-xs text-slate-500 font-mono">
              NIK: {citizen.nik} • {citizen.blokNo || "Desa Kedunggede"}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex bg-slate-100 p-1 rounded-2xl mb-6">
          <button
            onClick={() => setActiveTab("profil")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
              activeTab === "profil"
                ? "bg-white text-blue-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <User className="w-4 h-4" />
            <span>Isi / Edit Data Warga</span>
          </button>
          <button
            onClick={() => setActiveTab("password")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
              activeTab === "password"
                ? "bg-white text-blue-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>Ganti Password Warga</span>
          </button>
          <button
            onClick={() => setActiveTab("surat")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
              activeTab === "surat"
                ? "bg-white text-blue-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Riwayat Surat ({mySuratList.length})</span>
          </button>
        </div>

        {/* TAB 1: EDIT DATA WARGA */}
        {activeTab === "profil" && (
          <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nama Lengkap <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nomor NIK <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={nik}
                  onChange={(e) => setNik(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-mono text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nomor KK <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={noKK}
                  onChange={(e) => setNoKK(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-mono text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  No. HP / WhatsApp <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={noHp}
                  onChange={(e) => setNoHp(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@domain.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Jenis Kelamin</label>
                <select
                  value={jenisKelamin}
                  onChange={(e) => setJenisKelamin(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Tempat Lahir</label>
                <input
                  type="text"
                  value={tempatLahir}
                  onChange={(e) => setTempatLahir(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Tanggal Lahir</label>
                <input
                  type="date"
                  value={tanggalLahir}
                  onChange={(e) => setTanggalLahir(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Agama</label>
                <select
                  value={agama}
                  onChange={(e) => setAgama(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="Islam">Islam</option>
                  <option value="Kristen">Kristen</option>
                  <option value="Katolik">Katolik</option>
                  <option value="Hindu">Hindu</option>
                  <option value="Buddha">Buddha</option>
                  <option value="Konghucu">Konghucu</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Pekerjaan</label>
                <input
                  type="text"
                  value={pekerjaan}
                  onChange={(e) => setPekerjaan(e.target.value)}
                  placeholder="Contoh: Wiraswasta / Petani / PNS"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Dusun</label>
                <input
                  type="text"
                  value={dusun}
                  onChange={(e) => setDusun(e.target.value)}
                  placeholder="Contoh: Dusun 1 Krajan"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">RT / RW</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={rt}
                    onChange={(e) => setRt(e.target.value)}
                    placeholder="RT 01"
                    className="w-1/2 bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={rw}
                    onChange={(e) => setRw(e.target.value)}
                    placeholder="RW 02"
                    className="w-1/2 bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Alamat Lengkap (Blok / Jalan / Rumah)
              </label>
              <input
                type="text"
                value={blokNo}
                onChange={(e) => setBlokNo(e.target.value)}
                placeholder="Contoh: Dusun 1 Krajan RT 01 / RW 02 Desa Kedunggede"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            {profileSuccessMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{profileSuccessMsg}</span>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Perubahan Data Warga</span>
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: GANTI PASSWORD WARGA */}
        {activeTab === "password" && (
          <form onSubmit={handleChangePasswordSubmit} className="space-y-4 text-xs max-w-md mx-auto py-2">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-blue-900 space-y-1">
              <div className="font-bold flex items-center text-xs">
                <Lock className="w-4 h-4 text-blue-600 mr-1.5" />
                Ganti Password Akun Warga
              </div>
              <p className="text-[11px] text-blue-700">
                Ubah password Anda untuk menjaga keamanan akun warga digital Anda di Desa Kedunggede.
              </p>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Password Saat Ini <span className="text-rose-500">*</span>
              </label>
              <input
                type="password"
                value={currentPass}
                onChange={(e) => setCurrentPass(e.target.value)}
                placeholder="Masukkan password lama Anda..."
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Password Baru <span className="text-rose-500">*</span>
              </label>
              <input
                type="password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                placeholder="Minimal 3 karakter..."
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Ulangi Password Baru <span className="text-rose-500">*</span>
              </label>
              <input
                type="password"
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                placeholder="Konfirmasi password baru..."
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            {passError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{passError}</span>
              </div>
            )}

            {passSuccess && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{passSuccess}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-2"
            >
              <KeyRound className="w-4 h-4" />
              <span>Simpan Password Baru</span>
            </button>
          </form>
        )}

        {/* TAB 3: RIWAYAT SURAT WARGA */}
        {activeTab === "surat" && (
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-slate-900 flex items-center">
              <FileText className="w-4 h-4 text-blue-600 mr-2" />
              Daftar Permohonan Surat Atas Nama {citizen.nama}
            </h4>

            {mySuratList.length === 0 ? (
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center text-slate-500 text-xs">
                Anda belum pernah mengajukan surat digital. Silakan pilih menu "Surat Digital" untuk mengajukan surat baru secara mandiri.
              </div>
            ) : (
              <div className="space-y-2.5">
                {mySuratList.map((s) => (
                  <div key={s.id} className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1.5 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-900">{s.jenisSurat}</span>
                      <span className="font-mono text-[10px] text-slate-500">{s.kodeResi}</span>
                    </div>
                    <p className="text-slate-600">Keperluan: "{s.keperluan}"</p>
                    <div className="flex justify-between items-center pt-1 border-t border-slate-200 text-[10px]">
                      <span className="text-slate-500">{s.tanggalPengajuan}</span>
                      <span
                        className={`font-bold px-2 py-0.5 rounded ${
                          s.status === "Disetujui"
                            ? "bg-emerald-100 text-emerald-800"
                            : s.status === "Ditolak"
                            ? "bg-rose-100 text-rose-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {s.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
