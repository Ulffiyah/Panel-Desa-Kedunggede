import React, { useState } from "react";
import { X, UserPlus, CheckCircle2, Building2 } from "lucide-react";
import { Warga } from "../types";

interface NewCitizenModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddWarga: (warga: Omit<Warga, "id">) => void;
}

export const NewCitizenModal: React.FC<NewCitizenModalProps> = ({
  isOpen,
  onClose,
  onAddWarga,
}) => {
  const [nik, setNik] = useState("");
  const [noKK, setNoKK] = useState("");
  const [nama, setNama] = useState("");
  const [jenisKelamin, setJenisKelamin] = useState<"Laki-laki" | "Perempuan">("Laki-laki");
  const [blokNo, setBlokNo] = useState("");
  const [noHp, setNoHp] = useState("");
  const [statusPenghuni, setStatusPenghuni] = useState<"Tetap" | "Kontrak" | "Kost">("Tetap");
  const [statusKepalaKeluarga, setStatusKepalaKeluarga] = useState(false);
  const [pekerjaan, setPekerjaan] = useState("");
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nik || !nama || !blokNo) return;

    onAddWarga({
      nik,
      noKK,
      nama,
      jenisKelamin,
      blokNo,
      noHp,
      statusPenghuni,
      statusKepalaKeluarga,
      pekerjaan,
      tanggalMasuk: new Date().toISOString().split("T")[0],
    });

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
      // Reset
      setNik("");
      setNoKK("");
      setNama("");
      setBlokNo("");
      setNoHp("");
      setPekerjaan("");
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 shadow-xl relative text-slate-900 my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 border-b border-slate-100 pb-4 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Pendataan Warga Baru Desa</h3>
            <p className="text-xs text-slate-500">Pendaftaran warga pindahan/kontrak/baru di wilayah Desa Smart Village</p>
          </div>
        </div>

        {success ? (
          <div className="py-8 text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h4 className="text-base font-bold text-slate-900">Pendaftaran Warga Baru Berhasil!</h4>
            <p className="text-xs text-slate-500">Data warga telah tersimpan ke sistem kependudukan Desa.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  NIK (KTP) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={nik}
                  onChange={(e) => setNik(e.target.value)}
                  placeholder="16 Digit NIK"
                  maxLength={16}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-mono focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nomor Kartu Keluarga (KK)</label>
                <input
                  type="text"
                  value={noKK}
                  onChange={(e) => setNoKK(e.target.value)}
                  placeholder="16 Digit No. KK"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-mono focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Nama Lengkap Warga <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Nama sesuai KTP"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Jenis Kelamin</label>
                <select
                  value={jenisKelamin}
                  onChange={(e) => setJenisKelamin(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Alamat / Blok &amp; No Rumah <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={blokNo}
                  onChange={(e) => setBlokNo(e.target.value)}
                  placeholder="Contoh: Blok B No. 08"
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nomor HP / WhatsApp</label>
                <input
                  type="text"
                  value={noHp}
                  onChange={(e) => setNoHp(e.target.value)}
                  placeholder="Contoh: 081234567890"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Status Penghuni</label>
                <select
                  value={statusPenghuni}
                  onChange={(e) => setStatusPenghuni(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="Tetap">Tetap (Pemilik)</option>
                  <option value="Kontrak">Kontrak / Sewa</option>
                  <option value="Kost">Kost</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Pekerjaan</label>
                <input
                  type="text"
                  value={pekerjaan}
                  onChange={(e) => setPekerjaan(e.target.value)}
                  placeholder="Contoh: Pegawai Swasta, Wiraswasta"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center pt-5">
                <label className="flex items-center space-x-2 text-slate-700 cursor-pointer font-medium">
                  <input
                    type="checkbox"
                    checked={statusKepalaKeluarga}
                    onChange={(e) => setStatusKepalaKeluarga(e.target.checked)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Adalah Kepala Keluarga (KK)</span>
                </label>
              </div>
            </div>

            <div className="pt-3 flex justify-end space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 rounded-xl font-semibold"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs"
              >
                Simpan Data Warga
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
