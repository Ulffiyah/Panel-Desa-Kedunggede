import React, { useState } from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PieChart as PieIcon,
  Filter,
  CheckCircle2,
  XCircle,
  Download,
  Printer,
  Calendar,
  Search,
  Check,
  Building2,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";
import { TransaksiKas, StatusIuranKK } from "../types";

interface FinanceViewProps {
  kasList: TransaksiKas[];
  iuranKKList: StatusIuranKK[];
  searchQuery: string;
}

export const FinanceView: React.FC<FinanceViewProps> = ({
  kasList,
  iuranKKList,
  searchQuery,
}) => {
  const [activeTab, setActiveTab] = useState<"transaksi" | "iuran">("transaksi");
  const [jenisFilter, setJenisFilter] = useState<"Semua" | "Pemasukan" | "Pengeluaran">("Semua");
  const [iuranFilter, setIuranFilter] = useState<"Semua" | "Lunas" | "Belum Bayar">("Semua");

  // Cash Calculations
  const totalPemasukan = kasList
    .filter((k) => k.jenis === "Pemasukan")
    .reduce((acc, curr) => acc + curr.jumlah, 0);

  const totalPengeluaran = kasList
    .filter((k) => k.jenis === "Pengeluaran")
    .reduce((acc, curr) => acc + curr.jumlah, 0);

  const saldoKas = totalPemasukan - totalPengeluaran;

  // Iuran KK stats
  const totalKKTracked = iuranKKList.length;
  const totalLunas = iuranKKList.filter((i) => i.statusBulanIni === "Lunas").length;
  const persentaseLunas = totalKKTracked > 0 ? Math.round((totalLunas / totalKKTracked) * 100) : 0;

  // Chart Data
  const chartData = [
    { bulan: "Mei 2026", Pemasukan: 2400000, Pengeluaran: 1200000 },
    { bulan: "Juni 2026", Pemasukan: 2700000, Pengeluaran: 1800000 },
    { bulan: "Juli 2026", Pemasukan: totalPemasukan, Pengeluaran: totalPengeluaran },
  ];

  // Filtered Transactions
  const filteredKas = kasList.filter((k) => {
    const matchJenis = jenisFilter === "Semua" || k.jenis === jenisFilter;
    const matchSearch =
      k.keterangan.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.kategori.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.pencatat.toLowerCase().includes(searchQuery.toLowerCase());
    return matchJenis && matchSearch;
  });

  // Filtered Iuran KK
  const filteredIuran = iuranKKList.filter((i) => {
    const matchStatus = iuranFilter === "Semua" || i.statusBulanIni === iuranFilter;
    const matchSearch =
      i.namaKepalaKeluarga.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.blokNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.noKK.includes(searchQuery);
    return matchStatus && matchSearch;
  });

  const handleExportCSV = () => {
    const headers = "ID,Tanggal,Jenis,Kategori,Keterangan,Jumlah,Pencatat\n";
    const rows = kasList
      .map(
        (k) =>
          `"${k.id}","${k.tanggal}","${k.jenis}","${k.kategori}","${k.keterangan.replace(
            /"/g,
            '""'
          )}",${k.jumlah},"${k.pencatat}"`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Laporan_Kas_Desa_Juli_2026.csv`;
    a.click();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Total Saldo */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 text-slate-900 shadow-xs relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-emerald-700">Total Saldo Kas Desa &amp; RT</p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Rp {saldoKas.toLocaleString("id-ID")}
              </h3>
              <p className="text-[11px] text-slate-500 mt-2">
                ✓ Laporan keuangan diperbarui transparan secara real-time.
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
              <Wallet className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Card 2: Pemasukan Bulan Ini */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 text-slate-900 shadow-xs">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-slate-500">Pemasukan Kas (Juli 2026)</p>
              <h3 className="text-2xl font-bold text-emerald-600 mt-1">
                + Rp {totalPemasukan.toLocaleString("id-ID")}
              </h3>
              <p className="text-[11px] text-slate-500 mt-2 flex items-center">
                <TrendingUp className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                Iuran Warga, Donasi, &amp; Kas
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Card 3: Pengeluaran Bulan Ini */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 text-slate-900 shadow-xs">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-slate-500">Pengeluaran Kas (Juli 2026)</p>
              <h3 className="text-2xl font-bold text-rose-600 mt-1">
                - Rp {totalPengeluaran.toLocaleString("id-ID")}
              </h3>
              <p className="text-[11px] text-slate-500 mt-2 flex items-center">
                <TrendingDown className="w-3.5 h-3.5 mr-1 text-rose-600" />
                Pos Ronda, Fasum, &amp; Lampu Jalan
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center">
              <TrendingDown className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center">
              <PieIcon className="w-4 h-4 text-blue-600 mr-2" />
              Grafik Arus Kas Bulanan Desa &amp; RT
            </h3>
            <p className="text-xs text-slate-500">Perbandingan Pemasukan vs Pengeluaran per Bulan</p>
          </div>
          <button
            onClick={handleExportCSV}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition"
          >
            <Download className="w-3.5 h-3.5 text-blue-600" />
            <span>Export CSV</span>
          </button>
        </div>

        <div className="h-64 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="bulan" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={10} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip
                contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0", color: "#0f172a", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)" }}
                formatter={(value: any) => [`Rp ${Number(value).toLocaleString("id-ID")}`, ""]}
              />
              <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />
              <Bar dataKey="Pemasukan" fill="#10b981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Pengeluaran" fill="#f43f5e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tabs: Transaksi Kas vs Status Iuran KK */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveTab("transaksi")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                activeTab === "transaksi"
                  ? "bg-blue-600 text-white font-bold shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
              }`}
            >
              Rincian Transaksi Kas
            </button>
            <button
              onClick={() => setActiveTab("iuran")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                activeTab === "iuran"
                  ? "bg-blue-600 text-white font-bold shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200"
              }`}
            >
              Status Iuran KK Bulanan ({persentaseLunas}% Lunas)
            </button>
          </div>

          {activeTab === "transaksi" ? (
            <div className="flex items-center space-x-2 text-xs">
              <span className="text-slate-500 font-medium">Filter Jenis:</span>
              <select
                value={jenisFilter}
                onChange={(e) => setJenisFilter(e.target.value as any)}
                className="bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-2.5 py-1.5 text-xs focus:bg-white focus:border-blue-500 focus:outline-none font-medium"
              >
                <option value="Semua">Semua Jenis</option>
                <option value="Pemasukan">Pemasukan (+)</option>
                <option value="Pengeluaran">Pengeluaran (-)</option>
              </select>
            </div>
          ) : (
            <div className="flex items-center space-x-2 text-xs">
              <span className="text-slate-500 font-medium">Filter Status:</span>
              <select
                value={iuranFilter}
                onChange={(e) => setIuranFilter(e.target.value as any)}
                className="bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-2.5 py-1.5 text-xs focus:bg-white focus:border-blue-500 focus:outline-none font-medium"
              >
                <option value="Semua">Semua Status</option>
                <option value="Lunas">Sudah Lunas</option>
                <option value="Belum Bayar">Belum Bayar</option>
              </select>
            </div>
          )}
        </div>

        {/* TAB CONTENT 1: TRANSAKSI KAS */}
        {activeTab === "transaksi" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-3 rounded-l-xl">Tanggal</th>
                  <th className="p-3">Jenis</th>
                  <th className="p-3">Kategori</th>
                  <th className="p-3">Keterangan</th>
                  <th className="p-3 text-right">Jumlah (Rp)</th>
                  <th className="p-3 rounded-r-xl">Pencatat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredKas.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-500">
                      <Wallet className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                      <p className="font-bold text-slate-700">Belum Ada Transaksi Kas</p>
                      <p className="text-slate-500 text-[11px] mt-1">Pencatatan kas baru dapat ditambahkan oleh admin / bendahara RT.</p>
                    </td>
                  </tr>
                ) : (
                  filteredKas.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50 transition">
                      <td className="p-3 font-mono text-slate-600">{item.tanggal}</td>
                      <td className="p-3">
                        {item.jenis === "Pemasukan" ? (
                          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full inline-flex items-center">
                            + Pemasukan
                          </span>
                        ) : (
                          <span className="bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full inline-flex items-center">
                            - Pengeluaran
                          </span>
                        )}
                      </td>
                      <td className="p-3 font-semibold text-slate-900">{item.kategori}</td>
                      <td className="p-3 text-slate-600">{item.keterangan}</td>
                      <td
                        className={`p-3 text-right font-bold font-mono ${
                          item.jenis === "Pemasukan" ? "text-emerald-600" : "text-rose-600"
                        }`}
                      >
                        {item.jenis === "Pemasukan" ? "+" : "-"} Rp {item.jumlah.toLocaleString("id-ID")}
                      </td>
                      <td className="p-3 text-slate-500">{item.pencatat}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB CONTENT 2: STATUS IURAN KK */}
        {activeTab === "iuran" && (
          <div className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
              <div className="space-y-0.5">
                <span className="text-slate-500">Ringkasan Kesadaran Iuran Keamanan &amp; Kebersihan (Juli 2026):</span>
                <p className="text-sm font-bold text-slate-900">
                  {totalLunas} dari {totalKKTracked} Kepala Keluarga Sudah Lunas ({persentaseLunas}%)
                </p>
              </div>
              <div className="w-32 bg-slate-200 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-emerald-600 h-2.5 rounded-full"
                  style={{ width: `${persentaseLunas}%` }}
                ></div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-3 rounded-l-xl">Kepala Keluarga</th>
                    <th className="p-3">Alamat / Blok</th>
                    <th className="p-3">No. KK</th>
                    <th className="p-3">Nominal Iuran</th>
                    <th className="p-3">Status Bulan Ini</th>
                    <th className="p-3 rounded-r-xl">Terakhir Bayar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredIuran.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-slate-500">
                        <Building2 className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                        <p className="font-bold text-slate-700">Belum Ada Data Iuran Warga</p>
                        <p className="text-slate-500 text-[11px] mt-1">Data status iuran KK akan terbuat otomatis saat pendaftaran Warga Baru Kepala Keluarga (KK).</p>
                      </td>
                    </tr>
                  ) : (
                    filteredIuran.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 transition">
                        <td className="p-3 font-bold text-slate-900">{item.namaKepalaKeluarga}</td>
                        <td className="p-3 text-slate-600">{item.blokNo}</td>
                        <td className="p-3 font-mono text-slate-500">{item.noKK}</td>
                        <td className="p-3 font-mono text-slate-700">
                          Rp {item.nominalPerBulan.toLocaleString("id-ID")} / bln
                        </td>
                        <td className="p-3">
                          {item.statusBulanIni === "Lunas" ? (
                            <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full inline-flex items-center">
                              <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-600" />
                              Lunas
                            </span>
                          ) : (
                            <span className="bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full inline-flex items-center">
                              <XCircle className="w-3 h-3 mr-1 text-amber-600" />
                              Belum Bayar
                            </span>
                          )}
                        </td>
                        <td className="p-3 text-slate-500">{item.bulanTerakhirBayar}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
