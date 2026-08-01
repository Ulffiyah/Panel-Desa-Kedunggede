import React, { useState } from "react";
import { User, KeyRound, Lock, UserPlus, CheckCircle2, AlertCircle, Sparkles, X, Shield, ArrowRight } from "lucide-react";
import { Warga } from "../types";

interface CitizenLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  wargaList: Warga[];
  onLoginSuccess: (citizen: Warga) => void;
  onRegisterCitizen: (newWarga: Omit<Warga, "id">) => void;
}

export const CitizenLoginModal: React.FC<CitizenLoginModalProps> = ({
  isOpen,
  onClose,
  wargaList,
  onLoginSuccess,
  onRegisterCitizen,
}) => {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");

  // Login Form States
  const [nikOrHpInput, setNikOrHpInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");

  // Register Form States
  const [regNama, setRegNama] = useState("");
  const [regNik, setRegNik] = useState("");
  const [regNoKK, setRegNoKK] = useState("");
  const [regNoHp, setRegNoHp] = useState("");
  const [regBlokNo, setRegBlokNo] = useState("");
  const [regJenisKelamin, setRegJenisKelamin] = useState<"Laki-laki" | "Perempuan">("Laki-laki");
  const [regPekerjaan, setRegPekerjaan] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [registerError, setRegisterError] = useState("");

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    const target = wargaList.find(
      (w) =>
        w.nik.trim() === nikOrHpInput.trim() ||
        w.noHp.trim() === nikOrHpInput.trim() ||
        (w.email && w.email.trim().toLowerCase() === nikOrHpInput.trim().toLowerCase())
    );

    if (!target) {
      setLoginError("NIK / No. HP / Email tidak terdaftar. Silakan registrasi terlebih dahulu.");
      return;
    }

    const correctPassword = target.password || "123";
    if (passwordInput !== correctPassword) {
      setLoginError(`Password salah untuk akun ${target.nama}. (Default password: 123)`);
      return;
    }

    onLoginSuccess(target);
    onClose();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterError("");

    if (!regNama || !regNik || !regNoKK || !regNoHp || !regPassword) {
      setRegisterError("Mohon lengkapi semua kolom wajib (*)");
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setRegisterError("Konfirmasi password tidak cocok!");
      return;
    }

    if (wargaList.some((w) => w.nik === regNik)) {
      setRegisterError("NIK sudah terdaftar di sistem. Silakan langsung login.");
      return;
    }

    const newWargaData: Omit<Warga, "id"> = {
      nama: regNama.trim(),
      nik: regNik.trim(),
      noKK: regNoKK.trim(),
      noHp: regNoHp.trim(),
      blokNo: regBlokNo.trim() || "Desa Kedunggede",
      jenisKelamin: regJenisKelamin,
      statusPenghuni: "Tetap",
      statusKepalaKeluarga: true,
      pekerjaan: regPekerjaan.trim() || "Swasta",
      tanggalMasuk: new Date().toISOString().split("T")[0],
      password: regPassword,
      dusun: "Dusun Krajan",
      rt: "RT 01",
      rw: "RW 01",
    };

    onRegisterCitizen(newWargaData);
    
    // Automatically login the newly created citizen
    const createdCitizen: Warga = {
      ...newWargaData,
      id: `w_${Date.now()}`,
    };
    onLoginSuccess(createdCitizen);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl relative text-slate-900 my-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-md shrink-0">
            <User className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
              Portal Warga Mandiri
            </span>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              {activeTab === "login" ? "Masuk Layanan Warga" : "Pendaftaran Akun Warga"}
            </h3>
            <p className="text-xs text-slate-500">Desa Kedunggede, Kec. Lumbir, Kab. Banyumas</p>
          </div>
        </div>

        {/* Switcher Tab */}
        <div className="flex bg-slate-100 p-1 rounded-2xl mb-6">
          <button
            onClick={() => setActiveTab("login")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
              activeTab === "login"
                ? "bg-white text-blue-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>Login Warga</span>
          </button>
          <button
            onClick={() => setActiveTab("register")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
              activeTab === "register"
                ? "bg-white text-blue-600 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>Daftar Akun Baru</span>
          </button>
        </div>

        {/* TAB 1: LOGIN WARGA */}
        {activeTab === "login" && (
          <div className="space-y-5">
            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  NIK / No. HP / Email <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={nikOrHpInput}
                    onChange={(e) => setNikOrHpInput(e.target.value)}
                    placeholder="Masukkan NIK (16 angka) / No HP..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Password Akun Warga <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Masukkan Password..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              {loginError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-start space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-2"
              >
                <span>Masuk Ke Portal Warga</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* TAB 2: REGISTRATION */}
        {activeTab === "register" && (
          <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Nama Lengkap Warga <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={regNama}
                onChange={(e) => setRegNama(e.target.value)}
                placeholder="Contoh: Bpk. Slamet Widodo"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  NIK (16 Digit) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={regNik}
                  onChange={(e) => setRegNik(e.target.value)}
                  placeholder="3302..."
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-mono text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nomor KK (16 Digit) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={regNoKK}
                  onChange={(e) => setRegNoKK(e.target.value)}
                  placeholder="3302..."
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-mono text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  No. HP / WhatsApp <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={regNoHp}
                  onChange={(e) => setRegNoHp(e.target.value)}
                  placeholder="0812..."
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Jenis Kelamin</label>
                <select
                  value={regJenisKelamin}
                  onChange={(e) => setRegJenisKelamin(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Alamat Dusun / RT / RW</label>
                <input
                  type="text"
                  value={regBlokNo}
                  onChange={(e) => setRegBlokNo(e.target.value)}
                  placeholder="Contoh: Dusun Krajan RT 02 / RW 01"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Pekerjaan</label>
                <input
                  type="text"
                  value={regPekerjaan}
                  onChange={(e) => setRegPekerjaan(e.target.value)}
                  placeholder="Contoh: Petani / Wiraswasta"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Buat Password <span className="text-rose-500">*</span>
                </label>
                <input
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Minimal 3 Karakter..."
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Konfirmasi Password <span className="text-rose-500">*</span>
                </label>
                <input
                  type="password"
                  value={regConfirmPassword}
                  onChange={(e) => setRegConfirmPassword(e.target.value)}
                  placeholder="Ulangi Password..."
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            {registerError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-start space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{registerError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Daftar &amp; Masuk Akun Warga</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
