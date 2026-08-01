import {
  Warga,
  PengajuanSurat,
  TransaksiKas,
  StatusIuranKK,
  AspirasiWarga,
  Pengumuman,
  Agenda,
  JadwalRonda,
  GaleriItem,
  WilayahRTRW,
} from "../types";

export const initialWarga: Warga[] = [];

export const initialSurat: PengajuanSurat[] = [];

export const initialKas: TransaksiKas[] = [];

export const initialIuranKK: StatusIuranKK[] = [];

export const initialAspirasi: AspirasiWarga[] = [];

export const initialPengumuman: Pengumuman[] = [
  {
    id: "p_1",
    judul: "Kerja Bakti Masal & Persiapan Pesta Rakyat Desa Kedunggede",
    konten: "Dihimbau seluruh warga Desa Kedunggede (Kec. Lumbir) untuk menghadiri kerja bakti pembersihan lingkungan pada hari Minggu pukul 07.00 WIB.",
    kategori: "Penting",
    tanggal: "2026-07-25",
    penulis: "Pemerintah Desa Kedunggede",
    pinned: true,
  },
];

export const initialAgenda: Agenda[] = [];

export const initialJadwalRonda: JadwalRonda[] = [];

export const initialGaleri: GaleriItem[] = [
  {
    id: "g_1",
    judul: "Agrowisata Lembu Benggolo Kedunggede",
    tanggal: "2026-07-10",
    kategori: "Wisata",
    imageUrl: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&auto=format&fit=crop",
    deskripsi: "Ikon Wisata Edukasi Peternakan, Kuliner, dan Taman Bermain Keluarga Desa Kedunggede Lumbir.",
  },
];

export const initialWilayah: WilayahRTRW[] = [
  {
    id: "wil_1",
    dusun: "Dusun 1 Krajan",
    namaKadus: "Bpk. Suwarto",
    noHpKadus: "081234567890",
    rw: "RW 02",
    namaKetuaRW: "Bpk. Sugeng",
    noHpRW: "082198765432",
    rt: "RT 01",
    namaKetuaRT: "Bpk. Ahmad Fauzi",
    noHpRT: "081234567890",
    jumlahKK: 45,
    jumlahWarga: 180,
    keterangan: "Wilayah Krajan pusat pemukiman warga dan fasilitas desa",
  },
];

