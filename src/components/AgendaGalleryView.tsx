import React, { useState } from "react";
import {
  Calendar as CalendarIcon,
  ShieldCheck,
  Image as ImageIcon,
  Users,
  PhoneCall,
  Clock,
  MapPin,
  X,
  ChevronRight,
} from "lucide-react";
import { Agenda, JadwalRonda, GaleriItem } from "../types";

interface AgendaGalleryViewProps {
  agendaList: Agenda[];
  jadwalRonda: JadwalRonda[];
  galeriList: GaleriItem[];
}

export const AgendaGalleryView: React.FC<AgendaGalleryViewProps> = ({
  agendaList,
  jadwalRonda,
  galeriList,
}) => {
  const [activeTab, setActiveTab] = useState<"agenda" | "ronda" | "galeri" | "pengurus">("agenda");
  const [selectedPhoto, setSelectedPhoto] = useState<GaleriItem | null>(null);

  const pengurusList = [
    { nama: "H. Sastro Wijaya, S.IP", jabatan: "Kepala Desa", blok: "Kantor Desa", noHp: "081234567890", foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200" },
    { nama: "Hendra Wijaya", jabatan: "Sekretaris Desa", blok: "Balai Desa", noHp: "085611223344", foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200" },
    { nama: "Siti Rahmawati", jabatan: "Bendahara & Kaur Keuangan", blok: "Balai Desa", noHp: "081298765432", foto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200" },
    { nama: "Iwan Setiawan", jabatan: "Kasi Pemerintahan & Keamanan", blok: "Dusun 1", noHp: "081388990011", foto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header Navigation */}
      <div className="bg-white border border-slate-200 rounded-2xl p-3 flex flex-wrap gap-2 items-center justify-between shadow-xs">
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveTab("agenda")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition ${
              activeTab === "agenda"
                ? "bg-blue-600 text-white font-bold shadow-xs"
                : "bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
            }`}
          >
            <CalendarIcon className="w-4 h-4" />
            <span>Agenda Kegiatan</span>
          </button>

          <button
            onClick={() => setActiveTab("ronda")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition ${
              activeTab === "ronda"
                ? "bg-blue-600 text-white font-bold shadow-xs"
                : "bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Jadwal Ronda Siskamling</span>
          </button>

          <button
            onClick={() => setActiveTab("galeri")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition ${
              activeTab === "galeri"
                ? "bg-blue-600 text-white font-bold shadow-xs"
                : "bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Galeri Foto Desa</span>
          </button>

          <button
            onClick={() => setActiveTab("pengurus")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition ${
              activeTab === "pengurus"
                ? "bg-blue-600 text-white font-bold shadow-xs"
                : "bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Aparatur Desa</span>
          </button>
        </div>
      </div>

      {/* TAB 1: AGENDA KEGIATAN */}
      {activeTab === "agenda" && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center">
              <CalendarIcon className="w-5 h-5 text-blue-600 mr-2" />
              Jadwal &amp; Agenda Kegiatan Desa
            </h3>

            {agendaList.length === 0 ? (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center text-slate-500 text-xs">
                <CalendarIcon className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="font-bold text-slate-700">Belum Ada Agenda Kegiatan</p>
                <p className="text-slate-500 text-[11px] mt-1">Jadwal kegiatan lingkungan akan diumumkan di sini.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {agendaList.map((item) => (
                  <div key={item.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {item.kategori}
                      </span>
                      <span className="text-xs text-slate-500 font-mono">📅 {item.tanggal}</span>
                    </div>

                    <h4 className="font-bold text-slate-900 text-sm">{item.judul}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.deskripsi}</p>

                    <div className="pt-2 border-t border-slate-200 flex flex-wrap justify-between text-[11px] text-slate-500 gap-1">
                      <span className="flex items-center">
                        <Clock className="w-3.5 h-3.5 mr-1 text-blue-600" />
                        {item.waktu}
                      </span>
                      <span className="flex items-center">
                        <MapPin className="w-3.5 h-3.5 mr-1 text-amber-600" />
                        {item.lokasi}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: JADWAL RONDA SISKAMLING */}
      {activeTab === "ronda" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center">
                <ShieldCheck className="w-5 h-5 text-blue-600 mr-2" />
                Jadwal Patroli Siskamling / Ronda Malam RT 04
              </h3>
              <p className="text-xs text-slate-500">Patroli dimulai pukul 22.00 WIB s/d Subuh di Pos Satpam Utama</p>
            </div>
          </div>

          {jadwalRonda.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center text-slate-500 text-xs">
              <ShieldCheck className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="font-bold text-slate-700">Belum Ada Jadwal Ronda</p>
              <p className="text-slate-500 text-[11px] mt-1">Jadwal ronda malam warga belum diatur oleh pengurus.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {jadwalRonda.map((r, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                    <span className="font-bold text-blue-700 text-sm">Hari {r.hari}</span>
                    <span className="text-[10px] bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded font-semibold">
                      22.00 - 04.30 WIB
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs text-slate-500 font-medium">Petugas Warga:</span>
                    <ul className="space-y-1 pl-2">
                      {r.petugas.map((p, pIdx) => (
                        <li key={pIdx} className="text-xs text-slate-700 flex items-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mr-2"></span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-slate-500">
                      Koordinator: <strong className="text-slate-900">{r.koordinator}</strong>
                    </span>
                    {r.noHpKoordinator && (
                      <a
                        href={`https://wa.me/${r.noHpKoordinator.replace(/^0/, "62")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 hover:underline flex items-center font-semibold text-[11px]"
                      >
                        <PhoneCall className="w-3 h-3 mr-1" /> Contact
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: GALERI FOTO */}
      {activeTab === "galeri" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center">
            <ImageIcon className="w-5 h-5 text-blue-600 mr-2" />
            Galeri Kegiatan Momen Warga RT 04
          </h3>

          {galeriList.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center text-slate-500 text-xs">
              <ImageIcon className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="font-bold text-slate-700">Belum Ada Galeri Foto</p>
              <p className="text-slate-500 text-[11px] mt-1">Dokumentasi foto kegiatan warga akan diunggah di sini.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {galeriList.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedPhoto(item)}
                  className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden cursor-pointer hover:border-blue-500 transition group shadow-xs"
                >
                  <div className="h-44 overflow-hidden relative">
                    <img
                      src={item.imageUrl}
                      alt={item.judul}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute top-2 left-2 bg-white/90 text-blue-700 border border-slate-200 text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">
                      {item.kategori}
                    </span>
                  </div>
                  <div className="p-3">
                    <h4 className="font-bold text-slate-900 text-xs line-clamp-1">{item.judul}</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">{item.tanggal}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: PENGURUS RT */}
      {activeTab === "pengurus" && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center">
            <Users className="w-5 h-5 text-blue-600 mr-2" />
            Struktur Organisasi Pengurus RT 04 / RW 08
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pengurusList.map((p, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center space-y-2">
                <img
                  src={p.foto}
                  alt={p.nama}
                  className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-blue-500 shadow-xs"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{p.nama}</h4>
                  <p className="text-xs font-semibold text-blue-600">{p.jabatan}</p>
                  <p className="text-[11px] text-slate-500 mt-1">{p.blok}</p>
                </div>
                <a
                  href={`https://wa.me/${p.noHp.replace(/^0/, "62")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold hover:bg-emerald-100 transition"
                >
                  <PhoneCall className="w-3.5 h-3.5 mr-1 text-emerald-600" /> WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LIGHTBOX PHOTO MODAL */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-xl w-full p-5 space-y-3 relative text-slate-900 shadow-xl">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={selectedPhoto.imageUrl}
              alt={selectedPhoto.judul}
              className="w-full h-64 object-cover rounded-xl"
            />
            <div>
              <div className="flex items-center space-x-2">
                <span className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold px-2 py-0.5 rounded">
                  {selectedPhoto.kategori}
                </span>
                <span className="text-xs text-slate-500">{selectedPhoto.tanggal}</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mt-2">{selectedPhoto.judul}</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{selectedPhoto.deskripsi}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
