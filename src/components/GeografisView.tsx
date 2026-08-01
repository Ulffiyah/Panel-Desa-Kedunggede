import React, { useState } from "react";
import {
  MapPin,
  Compass,
  Layers,
  Navigation,
  Mountain,
  Trees,
  Building,
  School,
  Church,
  Shield,
  Download,
  Info,
  ExternalLink,
  Map as MapIcon,
  CheckCircle2,
  Phone,
  Home,
  Sparkles,
  Camera,
  Utensils,
  Award,
} from "lucide-react";
import { WilayahRTRW } from "../types";

interface GeografisViewProps {
  wilayahList: WilayahRTRW[];
}

export const GeografisView: React.FC<GeografisViewProps> = ({ wilayahList }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>("semua");
  const [activeTab, setActiveTab] = useState<"peta" | "lahan" | "dusun" | "orbitasi">("peta");
  const [selectedLocation, setSelectedLocation] = useState<string | null>("lembu-benggolo");

  // Markers for Desa Kedunggede, Lumbir, Banyumas
  const locations = [
    {
      id: "lembu-benggolo",
      nama: "Agrowisata Lembu Benggolo Kedunggede",
      kategori: "wisata",
      dusun: "Dusun 1 Krajan / Kedunggede",
      alamat: "Jl. Raya Utama Kedunggede, Kec. Lumbir, Kab. Banyumas",
      lat: -7.5215,
      lng: 109.0825,
      deskripsi: "Destinasi Agrowisata Edukasi Peternakan, Olahraga, Mini Zoo, Taman Bermain Anak, dan Kuliner Resto Keluarga Ikonik Desa Kedunggede Lumbir.",
      icon: <Sparkles className="w-4 h-4 text-amber-500" />,
      highlight: true,
    },
    {
      id: "balai-desa",
      nama: "Balai Desa Kedunggede",
      kategori: "pemerintahan",
      dusun: "Dusun 1 Krajan",
      alamat: "Jl. Raya Utama Lumbir No. 01, Kedunggede",
      lat: -7.5235,
      lng: 109.0832,
      deskripsi: "Pusat pelayanan administrasi kependudukan dan kantor Kepala Desa Kedunggede.",
      icon: <Building className="w-4 h-4 text-blue-600" />,
    },
    {
      id: "poskesdes",
      nama: "Poskesdes & Puskesmas Pembantu Kedunggede",
      kategori: "fasilitas",
      dusun: "Dusun 1 Krajan",
      alamat: "Jl. Raya Utama No. 04",
      lat: -7.524,
      lng: 109.084,
      deskripsi: "Pusat kesehatan masyarakat dan pelayanan posyandu warga desa.",
      icon: <Home className="w-4 h-4 text-emerald-600" />,
    },
    {
      id: "sdn1",
      nama: "SD Negeri 1 Kedunggede",
      kategori: "pendidikan",
      dusun: "Dusun 1 Krajan",
      alamat: "Jl. Pendidikan No. 12",
      lat: -7.522,
      lng: 109.081,
      deskripsi: "Sekolah Dasar Negeri pusat pendidikan dasar anak-anak Desa Kedunggede.",
      icon: <School className="w-4 h-4 text-amber-600" />,
    },
    {
      id: "sdn2",
      nama: "SD Negeri 2 Kedunggede",
      kategori: "pendidikan",
      dusun: "Dusun 2 Kedunggedang",
      alamat: "Jl. Lapangan No. 08",
      lat: -7.528,
      lng: 109.087,
      deskripsi: "Sekolah Dasar Negeri wilayah Kedunggedang.",
      icon: <School className="w-4 h-4 text-amber-600" />,
    },
    {
      id: "masjid-agung",
      nama: "Masjid Baitul Muttaqin Kedunggede",
      kategori: "ibadah",
      dusun: "Dusun 1 Krajan",
      alamat: "Jl. Masjid Raya No. 02",
      lat: -7.523,
      lng: 109.083,
      deskripsi: "Masjid utama tempat pengajian akbar dan ibadah warga desa.",
      icon: <Church className="w-4 h-4 text-purple-600" />,
    },
    {
      id: "pos-siskamling-1",
      nama: "Pos Siskamling Utama RT 01 / RW 01",
      kategori: "keamanan",
      dusun: "Dusun 1 Krajan",
      alamat: "RT 01 / RW 01 Dusun Krajan",
      lat: -7.521,
      lng: 109.08,
      deskripsi: "Pos ronda malam dan pusat siaga bencana wilayah Krajan.",
      icon: <Shield className="w-4 h-4 text-rose-600" />,
    },
    {
      id: "lapangan-desa",
      nama: "Lapangan Olahraga Desa Kedunggede",
      kategori: "fasilitas",
      dusun: "Dusun 3 Karanganyar",
      alamat: "Jl. Pemuda Karanganyar",
      lat: -7.531,
      lng: 109.089,
      deskripsi: "Lapangan sepak bola dan arena kegiatan perayaan peringatan Kemerdekaan/HUT Desa.",
      icon: <Building className="w-4 h-4 text-blue-600" />,
    },
    {
      id: "pasar-desa",
      nama: "Pasar Tradisional Kedunggede",
      kategori: "fasilitas",
      dusun: "Dusun 2 Kedunggedang",
      alamat: "Jl. Pasar Kedunggedang",
      lat: -7.527,
      lng: 109.086,
      deskripsi: "Pusat kegiatan ekonomi UMKM warga dan jual beli hasil tani desa.",
      icon: <Building className="w-4 h-4 text-emerald-600" />,
    },
  ];

  const filteredLocations = locations.filter((loc) => {
    if (selectedFilter === "semua") return true;
    return loc.kategori === selectedFilter;
  });

  const downloadGeografisCSV = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      "Parameter,Nilai,Keterangan\n" +
      "Nama Desa,Desa Kedunggede,Kecamatan Lumbir - Kabupaten Banyumas\n" +
      "Luas Wilayah,458.5 Hektar,4.58 km2\n" +
      "Topografi,45 - 120 mdpl,Dataran Rendah & Perbukitan\n" +
      "Jumlah Dusun,4 Dusun,Krajan - Kedunggedang - Karanganyar - Pasir\n" +
      "Jumlah RT/RW,16 RT / 4 RW,Terbagi di 4 Kadus\n" +
      "Batas Utara,Desa Karangmangu / Perhutani,Batas Hutan & Perkebunan\n" +
      "Batas Selatan,Desa Cikembulan,Batas Pemukiman & Sawah\n" +
      "Batas Timur,Desa Kedungwug,Batas Sungai & Sawah\n" +
      "Batas Barat,Desa Besuki,Batas Hutan Rakyat\n" +
      "Ikon Wisata Unggulan,Agrowisata Lembu Benggolo,Wisata Edukasi Peternakan & Resto Keluarga Kedunggede Lumbir Banyumas\n" +
      "Lahan Pertanian,185 Ha,40.3% dari Luas Desa\n" +
      "Pemukiman Warga,142 Ha,31.0% dari Luas Desa\n" +
      "Perkebunan,78 Ha,17.0% dari Luas Desa\n";

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Profil_Geografis_Desa_Kedunggede.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 -mr-12 -mt-12 w-64 h-64 rounded-full bg-blue-500/10 blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-blue-500/20 text-blue-200 border border-blue-400/30 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-xs">
              <MapPin className="w-3.5 h-3.5 text-blue-300" />
              <span>Profil Geografis Resmi</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Peta &amp; Geografis Desa Kedunggede (Kec. Lumbir, Kab. Banyumas)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Informasi spasial, batas administratif, tata guna lahan, topografi, serta lokasi fasilitas umum di Desa Kedunggede, Kecamatan Lumbir, Kabupaten Banyumas, Provinsi Jawa Tengah.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={downloadGeografisCSV}
              className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-xs cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Data Geografis</span>
            </button>
            <a
              href="https://maps.google.com/?q=Desa+Kedunggede+Lumbir+Banyumas"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-4 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Buka Google Maps</span>
            </a>
          </div>
        </div>
      </div>

      {/* Key Geo Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-500">Luas Wilayah Total</p>
              <h4 className="text-lg font-bold text-slate-900">458,5 Ha</h4>
              <p className="text-[10px] text-slate-400">± 4,58 km²</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-500">Jumlah Dusun / Kadus</p>
              <h4 className="text-lg font-bold text-slate-900">4 Dusun</h4>
              <p className="text-[10px] text-slate-400">Krajan, Kedunggedang, Karanganyar, Pasir</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Mountain className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-500">Ketinggian / Topografi</p>
              <h4 className="text-lg font-bold text-slate-900">45 - 120 mdpl</h4>
              <p className="text-[10px] text-slate-400">Dataran Rendah &amp; Perbukitan</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-500">Unit Wilayah</p>
              <h4 className="text-lg font-bold text-slate-900">16 RT / 4 RW</h4>
              <p className="text-[10px] text-slate-400">{wilayahList.length} Wilayah Terverifikasi</p>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Landmark: Agrowisata Lembu Benggolo */}
      <div className="bg-gradient-to-br from-amber-500/10 via-amber-50/50 to-emerald-50/60 border border-amber-200/80 rounded-2xl p-5 shadow-xs relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center space-x-1.5 bg-amber-500 text-slate-950 font-extrabold px-2.5 py-0.5 rounded-md text-[10px] uppercase tracking-wider shadow-xs">
              <Sparkles className="w-3 h-3 fill-slate-950" />
              <span>Ikon Wisata Unggulan Desa Kedunggede</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center">
              Agrowisata Lembu Benggolo Kedunggede (Lumbir, Banyumas)
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Pusat Agrowisata Edukasi Peternakan Sapi, Mini Zoo, Area Olahraga, Playground Bermain Anak, serta Resto Kuliner Keluarga yang menjadi kebanggaan Desa Kedunggede, Kec. Lumbir, Kab. Banyumas.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-medium text-slate-600">
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-white border border-slate-200">
                <Utensils className="w-3 h-3 text-amber-600 mr-1" /> Resto &amp; Kuliner
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-white border border-slate-200">
                <Trees className="w-3 h-3 text-emerald-600 mr-1" /> Edukasi Peternakan
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-white border border-slate-200">
                <Camera className="w-3 h-3 text-blue-600 mr-1" /> Mini Zoo &amp; Taman
              </span>
            </div>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-2 w-full md:w-auto">
            <a
              href="https://maps.google.com/?q=Agrowisata+Lembu+Benggolo+Kedunggede+Lumbir+Banyumas"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center space-x-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition shadow-xs text-center"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Petunjuk Arah (Maps)</span>
            </a>
            <button
              onClick={() => {
                setActiveTab("peta");
                setSelectedFilter("wisata");
                setSelectedLocation("lembu-benggolo");
              }}
              className="inline-flex items-center justify-center space-x-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-4 py-2 rounded-xl text-xs font-bold transition text-center"
            >
              <MapIcon className="w-3.5 h-3.5 text-blue-600" />
              <span>Lihat di Peta Desa</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Subtabs */}
      <div className="flex border-b border-slate-200 space-x-6">
        <button
          onClick={() => setActiveTab("peta")}
          className={`pb-3 text-xs font-bold flex items-center space-x-2 border-b-2 transition cursor-pointer ${
            activeTab === "peta"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-900"
          }`}
        >
          <MapIcon className="w-4 h-4" />
          <span>Peta Interaktif &amp; Fasilitas</span>
        </button>

        <button
          onClick={() => setActiveTab("lahan")}
          className={`pb-3 text-xs font-bold flex items-center space-x-2 border-b-2 transition cursor-pointer ${
            activeTab === "lahan"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-900"
          }`}
        >
          <Trees className="w-4 h-4" />
          <span>Penggunaan Lahan &amp; Batas</span>
        </button>

        <button
          onClick={() => setActiveTab("dusun")}
          className={`pb-3 text-xs font-bold flex items-center space-x-2 border-b-2 transition cursor-pointer ${
            activeTab === "dusun"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-900"
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Profil Dusun &amp; Kadus</span>
        </button>

        <button
          onClick={() => setActiveTab("orbitasi")}
          className={`pb-3 text-xs font-bold flex items-center space-x-2 border-b-2 transition cursor-pointer ${
            activeTab === "orbitasi"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-900"
          }`}
        >
          <Navigation className="w-4 h-4" />
          <span>Jarak &amp; Access Pusat</span>
        </button>
      </div>

      {/* TAB 1: Peta Interaktif & Fasilitas */}
      {activeTab === "peta" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Map View Container */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-100">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 flex items-center">
                    <MapPin className="w-4 h-4 text-blue-600 mr-2" />
                    Peta Lokasi Desa Kedunggede
                  </h3>
                  <p className="text-[11px] text-slate-500">Pilih filter kategori untuk melihat sebaran titik fasilitas umum desa.</p>
                </div>

                {/* Filter Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "semua", label: "Semua Titik" },
                    { id: "wisata", label: "Wisata Lembu Benggolo" },
                    { id: "pemerintahan", label: "Kantor & Balai" },
                    { id: "fasilitas", label: "Fasilitas Umum" },
                    { id: "pendidikan", label: "Sekolah" },
                    { id: "ibadah", label: "Ibadah" },
                    { id: "keamanan", label: "Pos Ronda" },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setSelectedFilter(f.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                        selectedFilter === f.id
                          ? "bg-blue-600 text-white shadow-xs"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Map Canvas / OpenStreetMap Frame Simulation with Red Boundary Overlay */}
              <div className="relative rounded-xl overflow-hidden border-2 border-red-500/80 bg-slate-900 h-[380px] shadow-inner group">
                <iframe
                  title="Peta Desa Kedunggede"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight={0}
                  marginWidth={0}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=109.0700%2C-7.5350%2C109.1000%2C-7.5150&amp;layer=mapnik&amp;marker=-7.5235%2C109.0832"
                  className="w-full h-full opacity-90 hover:opacity-100 transition-opacity"
                ></iframe>

                {/* SVG Red Boundary Polygon Overlay for Desa Kedunggede */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 500 380" preserveAspectRatio="none">
                    {/* Translucent Red Fill & Red Dashed Boundary Line for Desa Kedunggede */}
                    <polygon
                      points="120,80 260,60 410,110 430,240 340,330 180,310 90,210"
                      fill="rgba(239, 68, 68, 0.18)"
                      stroke="#dc2626"
                      strokeWidth="3.5"
                      strokeDasharray="8 4"
                      className="animate-pulse"
                    />
                  </svg>
                </div>

                {/* Top Left Red Marker Badge */}
                <div className="absolute top-3 left-3 bg-red-900/90 text-white backdrop-blur-md px-3 py-1.5 rounded-xl border border-red-500/80 text-[10px] font-mono flex items-center space-x-2 shadow-md">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400 animate-ping"></span>
                  <span className="font-bold text-red-200">Batas Wilayah Desa Kedunggede (Tergambar Merah)</span>
                </div>

                {/* Top Right Red Pin Indicator */}
                <div className="absolute top-3 right-3 bg-red-600 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center space-x-1 shadow-md">
                  <MapPin className="w-3 h-3 text-white fill-red-600" />
                  <span>Kedunggede, Lumbir, Banyumas</span>
                </div>

                {/* Center Red Floating Pin Pointer */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center">
                  <div className="bg-red-600 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow-lg border border-white flex items-center space-x-1 animate-bounce">
                    <MapPin className="w-3 h-3 text-white" />
                    <span>Pusat Desa Kedunggede</span>
                  </div>
                  <div className="w-2.5 h-2.5 bg-red-600 rotate-45 -mt-1 border-r border-b border-white"></div>
                </div>

                {/* Location Quick Overlay Cards with Red Highlight */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md border-2 border-red-200 p-3 rounded-xl shadow-lg flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 rounded-lg bg-red-100 text-red-700 font-bold shrink-0">
                      <MapPin className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">
                        {selectedLocation
                          ? locations.find((l) => l.id === selectedLocation)?.nama
                          : "Balai Desa Kedunggede (Pusat Pemerintahan)"}
                      </p>
                      <p className="text-[10px] text-slate-500">
                        {selectedLocation
                          ? locations.find((l) => l.id === selectedLocation)?.alamat
                          : "Jl. Raya Utama Lumbir No. 01, Dusun 1 Krajan, Kedunggede, Lumbir"}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-1">
                    <span className="text-[10px] bg-red-100 text-red-800 border border-red-200 font-bold px-2 py-0.5 rounded">
                      Wilayah Merah Kedunggede
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Location Items List */}
          <div className="space-y-3">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3 max-h-[480px] overflow-y-auto">
              <h4 className="text-xs font-bold text-slate-900 flex items-center justify-between">
                <span>Daftar Titik Penting ({filteredLocations.length})</span>
                <span className="text-[10px] text-slate-400 font-normal">Klik untuk lihat detail</span>
              </h4>

              <div className="space-y-2">
                {filteredLocations.map((loc) => (
                  <div
                    key={loc.id}
                    onClick={() => setSelectedLocation(loc.id)}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition ${
                      selectedLocation === loc.id
                        ? "bg-blue-50/80 border-blue-500 text-blue-950 shadow-xs"
                        : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800"
                    }`}
                  >
                    <div className="flex items-start space-x-2.5">
                      <div className="p-1.5 rounded-lg bg-white border border-slate-200 shrink-0 mt-0.5">
                        {loc.icon}
                      </div>
                      <div className="space-y-0.5 flex-1">
                        <div className="flex items-center justify-between">
                          <h5 className="font-bold text-slate-900 text-xs">{loc.nama}</h5>
                        </div>
                        <p className="text-[10px] text-slate-500">{loc.dusun} • {loc.alamat}</p>
                        <p className="text-[11px] text-slate-600 line-clamp-2 mt-1">{loc.deskripsi}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Penggunaan Lahan & Batas-Batas */}
      {(activeTab === "lahan" || activeTab === "peta") && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Card 1: Batas Wilayah Administrative */}
          <div className="bg-white border-2 border-red-200 rounded-2xl p-5 shadow-xs space-y-4 relative">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center">
                <Compass className="w-4 h-4 text-red-600 mr-2" />
                Batas-Batas Wilayah Desa Kedunggede
              </h3>
              <span className="text-[10px] font-extrabold bg-red-100 text-red-700 px-2.5 py-1 rounded-full border border-red-300">
                Garis Merah Batas Desa
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Desa Kedunggede (Kecamatan Lumbir, Kabupaten Banyumas) berada di posisi strategis yang dilingkupi garis batas wilayah berwarna merah.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-1">
                <span className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-wider block">
                  UTARA (North)
                </span>
                <p className="text-xs font-bold text-slate-900">Desa Karangmangu</p>
                <p className="text-[10px] text-slate-600">Berbatasan dengan Wilayah Hutan Perhutani &amp; Perkebunan</p>
              </div>

              <div className="p-3 bg-blue-50/60 border border-blue-200 rounded-xl space-y-1">
                <span className="text-[10px] font-extrabold text-blue-800 uppercase tracking-wider block">
                  SELATAN (South)
                </span>
                <p className="text-xs font-bold text-slate-900">Desa Cikembulan</p>
                <p className="text-[10px] text-slate-600">Berbatasan dengan Lahan Pertanian &amp; Jalan Kecamatan</p>
              </div>

              <div className="p-3 bg-amber-50/60 border border-amber-200 rounded-xl space-y-1">
                <span className="text-[10px] font-extrabold text-amber-800 uppercase tracking-wider block">
                  TIMUR (East)
                </span>
                <p className="text-xs font-bold text-slate-900">Desa Kedungwug</p>
                <p className="text-[10px] text-slate-600">Berbatasan dengan Sungai &amp; Area Sawah Irigasi</p>
              </div>

              <div className="p-3 bg-purple-50/60 border border-purple-200 rounded-xl space-y-1">
                <span className="text-[10px] font-extrabold text-purple-800 uppercase tracking-wider block">
                  BARAT (West)
                </span>
                <p className="text-xs font-bold text-slate-900">Desa Besuki</p>
                <p className="text-[10px] text-slate-600">Berbatasan dengan Hutan Rakyat &amp; Area Perkebunan Warga</p>
              </div>
            </div>
          </div>

          {/* Card 2: Penggunaan Lahan (Land Use Distribution) */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center">
              <Trees className="w-4 h-4 text-emerald-600 mr-2" />
              Pembagian Tata Guna Lahan Desa (458,5 Ha)
            </h3>

            <div className="space-y-3">
              {[
                { nama: "Sawah & Pertanian Padi/Palawija", luas: "185,0 Ha", persen: 40.3, color: "bg-emerald-500" },
                { nama: "Pemukiman & Pekarangan Warga", luas: "142,0 Ha", persen: 31.0, color: "bg-blue-500" },
                { nama: "Perkebunan & Ladang Warga", luas: "78,0 Ha", persen: 17.0, color: "bg-amber-500" },
                { nama: "Fasilitas Umum, Jalan & Kas Desa", luas: "35,5 Ha", persen: 7.7, color: "bg-purple-500" },
                { nama: "Hutan Desa & Aliran Sungai", luas: "18,0 Ha", persen: 4.0, color: "bg-teal-500" },
              ].map((lahan, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-800">{lahan.nama}</span>
                    <span className="font-mono text-slate-600 font-bold">{lahan.luas} ({lahan.persen}%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${lahan.color} rounded-full transition-all duration-500`}
                      style={{ width: `${lahan.persen}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-start space-x-2">
              <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <p>
                Sektor pertanian padi dan palawija menjadi penopang utama perekonomian Desa Kedunggede dengan dukungan sistem irigasi teknis dari aliran sungai desa.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Profil Dusun & Kadus Kedunggede */}
      {(activeTab === "dusun" || activeTab === "peta") && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center">
                <Home className="w-5 h-5 text-blue-600 mr-2" />
                Wilayah Administrasi 4 Dusun di Desa Kedunggede
              </h3>
              <p className="text-xs text-slate-500">
                Pembagian wilayah kadusun yang dipimpin Kepala Dusun (Kadus) beserta daftar RT/RW terkait.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                dusun: "Dusun 1 Krajan",
                kadus: "Iwan Setiawan",
                rtRw: "RT 01, 02, 03, 04 / RW 01",
                luas: "115 Ha",
                landmark: "Balai Desa, Poskesdes, SDN 1",
                warna: "border-blue-200 bg-blue-50/30",
              },
              {
                dusun: "Dusun 2 Kedunggedang",
                kadus: "Hendra Wijaya",
                rtRw: "RT 05, 06, 07, 08 / RW 02",
                luas: "120 Ha",
                landmark: "Pasar Desa, SDN 2, Lapangan",
                warna: "border-emerald-200 bg-emerald-50/30",
              },
              {
                dusun: "Dusun 3 Karanganyar",
                kadus: "Budi Santoso",
                rtRw: "RT 09, 10, 11, 12 / RW 03",
                luas: "110 Ha",
                landmark: "Sawah Irigasi, Pos Ronda RW 03",
                warna: "border-amber-200 bg-amber-50/30",
              },
              {
                dusun: "Dusun 4 Pasir",
                kadus: "Slamet Raharjo",
                rtRw: "RT 13, 14, 15, 16 / RW 04",
                luas: "113.5 Ha",
                landmark: "Perkebunan Warga, Masjid Baitul Muttaqin",
                warna: "border-purple-200 bg-purple-50/30",
              },
            ].map((d, i) => (
              <div key={i} className={`p-4 rounded-xl border ${d.warna} space-y-2 text-xs`}>
                <div className="flex justify-between items-start">
                  <h4 className="font-extrabold text-slate-900 text-sm">{d.dusun}</h4>
                  <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200">
                    {d.luas}
                  </span>
                </div>
                <div className="space-y-1 text-slate-700">
                  <p><strong>Kepala Dusun (Kadus)</strong>: {d.kadus}</p>
                  <p><strong>Cakupan RT/RW</strong>: {d.rtRw}</p>
                  <p className="text-[11px] text-slate-500"><strong>Fasilitas Utama</strong>: {d.landmark}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: Orbitasi & Aksesibilitas */}
      {(activeTab === "orbitasi" || activeTab === "peta") && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center">
            <Navigation className="w-4 h-4 text-indigo-600 mr-2" />
            Orbitasi &amp; Aksesibilitas Desa Kedunggede ke Pusat Kota
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Ke Ibu Kota Kecamatan (Lumbir)</span>
              <h4 className="text-xl font-extrabold text-slate-900">3,5 km</h4>
              <p className="text-slate-600">Waktu tempuh ± 10 menit (Kec. Lumbir)</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Ke Ibu Kota Kabupaten (Purwokerto / Banyumas)</span>
              <h4 className="text-xl font-extrabold text-slate-900">42,0 km</h4>
              <p className="text-slate-600">Waktu tempuh ± 1 jam via Jalur Nasional Lumbir - Ajibarang - Purwokerto</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Ke Ibu Kota Provinsi (Semarang)</span>
              <h4 className="text-xl font-extrabold text-slate-900">210,0 km</h4>
              <p className="text-slate-600">Waktu tempuh ± 4,5 jam via Jalur Provinsi Jawa Tengah</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
