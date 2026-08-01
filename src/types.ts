export type AppMode = "citizen" | "admin";

export type TabType = 
  | "dashboard" 
  | "wilayah"
  | "geografis"
  | "surat" 
  | "keuangan" 
  | "aspirasi" 
  | "agenda" 
  | "admin";

export interface Warga {
  id: string;
  nik: string;
  noKK: string;
  nama: string;
  jenisKelamin: "Laki-laki" | "Perempuan";
  blokNo: string; // e.g., "Blok A No. 12"
  noHp: string;
  statusPenghuni: "Tetap" | "Kontrak" | "Kost";
  statusKepalaKeluarga: boolean;
  pekerjaan?: string;
  tanggalMasuk?: string;
  password?: string; // Password login warga
  email?: string;
  tempatLahir?: string;
  tanggalLahir?: string;
  agama?: string;
  statusPerkawinan?: string;
  dusun?: string;
  rt?: string;
  rw?: string;
}

export type JenisSurat = 
  | "Surat Keterangan Tidak Mampu (SkTM)"
  | "Surat Keterangan Domisili"
  | "Surat Keterangan Usaha (SKU)"
  | "Surat Pengantar Nikah"
  | "Surat Pengantar SKCK"
  | "Surat Keterangan Kelahiran / Kematian"
  | "Surat Pengantar Pindah Tempat";

export type StatusSurat = "Menunggu Verifikasi" | "Diproses RT" | "Disetujui" | "Ditolak";

export interface PengajuanSurat {
  id: string;
  kodeResi: string;
  jenisSurat: JenisSurat;
  nikPemohon: string;
  namaPemohon: string;
  noKK: string;
  dusun?: string;
  rw?: string;
  rt?: string;
  blokNo: string;
  noHp: string;
  keperluan: string;
  tanggalPengajuan: string;
  status: StatusSurat;
  nomorSuratResmi?: string;
  catatanAdmin?: string;
  tanggalDisetujui?: string;
}

export type KategoriTransaksi = 
  | "Iuran Keamanan"
  | "Iuran Kebersihan"
  | "Donasi Warga"
  | "Kas RT Sukarela"
  | "Operasional Pos Ronda"
  | "Perbaikan Lampu Jalan & Fasum"
  | "Konsumsi Gotong Royong"
  | "Santunan & Duka Cita"
  | "Lain-lain";

export interface TransaksiKas {
  id: string;
  tanggal: string;
  jenis: "Pemasukan" | "Pengeluaran";
  kategori: KategoriTransaksi;
  keterangan: string;
  jumlah: number;
  pencatat: string;
}

export interface StatusIuranKK {
  noKK: string;
  namaKepalaKeluarga: string;
  blokNo: string;
  statusBulanIni: "Lunas" | "Belum Bayar";
  nominalPerBulan: number;
  bulanTerakhirBayar: string;
}

export type StatusAspirasi = "Menunggu" | "Diproses" | "Selesai" | "Ditolak";

export interface AspirasiWarga {
  id: string;
  tanggal: string;
  namaWarga: string; // "Anonim" or citizen name
  blokNo?: string;
  kategori: "Keamanan" | "Kebersihan" | "Fasilitas Publik" | "Kebisingan / Ketertiban" | "Lainnya";
  judul: string;
  deskripsi: string;
  status: StatusAspirasi;
  tanggapanAdmin?: string;
  tanggalTanggapan?: string;
}

export interface Pengumuman {
  id: string;
  judul: string;
  konten: string;
  kategori: "Penting" | "Kegiatan" | "Informasi Umum" | "Duka Cita";
  tanggal: string;
  penulis: string;
  pinned?: boolean;
}

export interface Agenda {
  id: string;
  judul: string;
  tanggal: string;
  waktu: string;
  lokasi: string;
  kategori: "Gotong Royong" | "Posyandu" | "Ronda" | "Rapat RT" | "Arisan PKK" | "Lainnya";
  deskripsi: string;
}

export interface JadwalRonda {
  hari: string;
  petugas: string[];
  koordinator: string;
  noHpKoordinator: string;
}

export interface GaleriItem {
  id: string;
  judul: string;
  tanggal: string;
  kategori: string;
  imageUrl: string;
  deskripsi: string;
}

export interface WilayahRTRW {
  id: string;
  dusun: string;         // e.g. "Dusun Krajan" / "Kadus 1"
  namaKadus: string;     // e.g. "Bpk. Bambang"
  noHpKadus?: string;
  rw: string;            // e.g. "RW 01" or "RW 08"
  namaKetuaRW?: string;  // e.g. "Bpk. H. Sukarno"
  noHpRW?: string;
  rt: string;            // e.g. "RT 01" or "RT 04"
  namaKetuaRT?: string;  // e.g. "Bpk. Slamet"
  noHpRT?: string;
  jumlahKK?: number;
  jumlahWarga?: number;
  keterangan?: string;
}
