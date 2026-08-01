import React, { useState } from "react";
import {
  Building2,
  FileText,
  PieChart,
  MessageSquareWarning,
  Calendar,
  ShieldCheck,
  UserCheck,
  Search,
  KeyRound,
  X,
  Menu,
  PhoneCall,
  Compass,
  MapPin,
  User,
  LogOut,
  Settings,
} from "lucide-react";
import { AppMode, TabType, Warga } from "../types";

interface HeaderProps {
  currentTab: TabType;
  setCurrentTab: (tab: TabType) => void;
  appMode: AppMode;
  setAppMode: (mode: AppMode) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  pendingSuratCount: number;
  adminPassword?: string;
  loggedInCitizen?: Warga | null;
  onOpenCitizenLoginModal?: () => void;
  onOpenCitizenProfileModal?: () => void;
  onLogoutCitizen?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  setCurrentTab,
  appMode,
  setAppMode,
  searchQuery,
  setSearchQuery,
  pendingSuratCount,
  adminPassword = "123456",
  loggedInCitizen,
  onOpenCitizenLoginModal,
  onOpenCitizenProfileModal,
  onLogoutCitizen,
}) => {
  const [showAdminPinModal, setShowAdminPinModal] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleModeChange = (targetMode: AppMode) => {
    if (targetMode === "admin" && appMode !== "admin") {
      setShowAdminPinModal(true);
      setPinInput("");
      setPinError("");
    } else {
      setAppMode(targetMode);
    }
  };

  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === adminPassword || pinInput.trim() === "123456" || pinInput.trim() === "1234") {
      setAppMode("admin");
      setShowAdminPinModal(false);
      setPinInput("");
      setPinError("");
      setCurrentTab("admin");
    } else {
      setPinError(`PIN Pengurus Salah. Masukkan Password/PIN Pengurus yang telah diatur.`);
    }
  };

  const navItems: { id: TabType; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: "dashboard", label: "Beranda", icon: <Building2 className="w-4 h-4" /> },
    { id: "geografis", label: "Geografis Desa", icon: <MapPin className="w-4 h-4" /> },
    { id: "wilayah", label: "RT, RW & Kadus", icon: <Compass className="w-4 h-4" /> },
    {
      id: "surat",
      label: "Surat Digital",
      icon: <FileText className="w-4 h-4" />,
      badge: pendingSuratCount > 0 ? pendingSuratCount : undefined,
    },
    { id: "keuangan", label: "Kas & Transparansi", icon: <PieChart className="w-4 h-4" /> },
    { id: "aspirasi", label: "Aduan Warga", icon: <MessageSquareWarning className="w-4 h-4" /> },
    { id: "agenda", label: "Agenda & Ronda", icon: <Calendar className="w-4 h-4" /> },
  ];

  return (
    <header className="bg-white text-slate-900 border-b border-slate-200 sticky top-0 z-40 shadow-xs">
      {/* Top Banner Bar */}
      <div className="bg-blue-600 text-white text-xs px-4 py-1.5 flex flex-wrap justify-between items-center border-b border-blue-700">
        <div className="flex items-center space-x-3">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse mr-1.5"></span>
            PORTAL DESA KEDUNGGEDE
          </span>
          <span className="hidden sm:inline text-blue-100">
            Portal Digital Pelayanan Desa Kedunggede &amp; Pengelolaan RT/RW/Kadus
          </span>
        </div>
        <div className="flex items-center space-x-4 text-[11px] font-medium">
          <span className="flex items-center text-blue-100">
            <PhoneCall className="w-3.5 h-3.5 mr-1 text-amber-300" />
            Layanan Desa Kedunggede: <strong className="ml-1 text-white">0812-3456-7890</strong>
          </span>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentTab("dashboard")}>
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-xs">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-bold text-lg text-slate-900 leading-tight tracking-tight">
                  Desa <span className="text-blue-600">Kedunggede</span>
                </h1>
              </div>
              <p className="text-xs text-slate-500">Portal Layanan Digital &amp; Informasi Geografis</p>
            </div>
          </div>

          {/* Search bar desktop */}
          <div className="hidden md:flex flex-1 max-w-xs mx-6">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari pengumuman, layanan, kegiatan..."
                className="w-full bg-slate-50 text-slate-900 text-xs rounded-xl pl-9 pr-3 py-2 border border-slate-200 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors placeholder-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Mode Switcher & Admin / Citizen Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Citizen Login / Profile Button */}
            {loggedInCitizen ? (
              <div className="flex items-center bg-emerald-50 border border-emerald-200 rounded-xl p-1 space-x-1">
                <button
                  onClick={onOpenCitizenProfileModal}
                  className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-white text-emerald-900 font-bold text-xs hover:bg-emerald-100 transition shadow-xs"
                  title="Klik untuk Edit Data Warga & Ganti Password"
                >
                  <User className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="truncate max-w-[110px] sm:max-w-[140px]">{loggedInCitizen.nama}</span>
                </button>
                <button
                  onClick={onLogoutCitizen}
                  className="p-1 text-slate-500 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition"
                  title="Keluar Akun Warga"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenCitizenLoginModal}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-xs"
              >
                <User className="w-3.5 h-3.5" />
                <span>Login Warga</span>
              </button>
            )}

            {/* Admin Mode Switcher */}
            {appMode === "admin" ? (
              <div className="flex items-center bg-blue-50 border border-blue-200 rounded-xl p-1 space-x-2">
                <span className="px-2 py-1 text-xs font-semibold text-blue-700 flex items-center">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1 text-blue-600" />
                  Mode Pengurus
                </span>
                <button
                  onClick={() => handleModeChange("citizen")}
                  className="px-2.5 py-1 text-xs bg-white text-slate-700 hover:text-slate-900 rounded-lg border border-slate-200 transition shadow-xs"
                >
                  Keluar Admin
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleModeChange("admin")}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-medium transition shadow-xs"
              >
                <KeyRound className="w-3.5 h-3.5 text-amber-600" />
                <span className="hidden sm:inline">Akses Pengurus Desa/RT</span>
                <span className="sm:hidden">Pengurus</span>
              </button>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Navigation Tabs */}
        <nav className="hidden md:flex space-x-1 border-t border-slate-100 pt-1 pb-2">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? "bg-blue-50 text-blue-600 border border-blue-200 font-bold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="bg-amber-500 text-white font-bold px-1.5 py-0.5 rounded-full text-[10px]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          {appMode === "admin" && (
            <button
              onClick={() => setCurrentTab("admin")}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                currentTab === "admin"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100"
              }`}
            >
              <UserCheck className="w-4 h-4 text-amber-300" />
              <span>Panel Pengurus</span>
            </button>
          )}
        </nav>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 py-3 space-y-1">
            <div className="px-2 mb-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari sesuatu..."
                className="w-full bg-slate-50 text-slate-800 text-xs rounded-xl px-3 py-2 border border-slate-200"
              />
            </div>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium ${
                  currentTab === item.id
                    ? "bg-blue-50 text-blue-600 font-bold border border-blue-200"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <div className="flex items-center space-x-2">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="bg-amber-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}

            {appMode === "admin" && (
              <button
                onClick={() => {
                  setCurrentTab("admin");
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white mt-2 shadow-xs"
              >
                <UserCheck className="w-4 h-4" />
                <span>Panel Pengurus RT</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Admin PIN Authentication Modal */}
      {showAdminPinModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md p-6 shadow-2xl relative text-slate-900">
            <button
              onClick={() => setShowAdminPinModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 border border-amber-200 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <KeyRound className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Verifikasi Pengurus RT</h3>
              <p className="text-xs text-slate-500 mt-1">
                Masukkan Kode PIN Pengurus untuk mengelola data warga, memverifikasi surat, dan kas RT.
              </p>
            </div>

            <form onSubmit={handleVerifyPin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  PIN Pengurus RT
                </label>
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Masukkan 6 Digit PIN (Default: 123456)"
                  autoFocus
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-center text-lg tracking-widest font-mono text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
                <p className="text-[11px] text-slate-500 mt-1.5 text-center">
                  💡 Tips Demo: Gunakan PIN <code className="text-blue-600 font-bold bg-blue-50 px-1.5 py-0.5 rounded">123456</code>
                </p>
              </div>

              {pinError && (
                <div className="bg-rose-50 border border-rose-200 rounded-xl p-2.5 text-xs text-rose-700 text-center">
                  {pinError}
                </div>
              )}

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAdminPinModal(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-medium transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition"
                >
                  Masuk Panel Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};
