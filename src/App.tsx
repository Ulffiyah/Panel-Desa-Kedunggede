import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { DashboardView } from "./components/DashboardView";
import { LetterServiceView } from "./components/LetterServiceView";
import { FinanceView } from "./components/FinanceView";
import { ComplaintsView } from "./components/ComplaintsView";
import { AgendaGalleryView } from "./components/AgendaGalleryView";
import { WilayahView } from "./components/WilayahView";
import { GeografisView } from "./components/GeografisView";
import { AdminPanel } from "./components/AdminPanel";
import { NewCitizenModal } from "./components/NewCitizenModal";
import { CitizenLoginModal } from "./components/CitizenLoginModal";
import { CitizenProfileModal } from "./components/CitizenProfileModal";
import {
  initialWarga,
  initialSurat,
  initialKas,
  initialIuranKK,
  initialAspirasi,
  initialPengumuman,
  initialAgenda,
  initialJadwalRonda,
  initialGaleri,
  initialWilayah,
} from "./data/initialData";
import {
  AppMode,
  TabType,
  Warga,
  PengajuanSurat,
  TransaksiKas,
  StatusIuranKK,
  AspirasiWarga,
  Pengumuman,
  Agenda,
  JadwalRonda,
  WilayahRTRW,
} from "./types";

export default function App() {
  const [appMode, setAppMode] = useState<AppMode>("citizen");
  const [currentTab, setCurrentTab] = useState<TabType>("dashboard");
  const [searchQuery, setSearchQuery] = useState("");

  // Auth & Security States with LocalStorage per Device
  const [adminPassword, setAdminPassword] = useState<string>(() => {
    return localStorage.getItem("kedunggede_v0_admin_pass") || "123456";
  });

  const [wargaList, setWargaList] = useState<Warga[]>(() => {
    const saved = localStorage.getItem("kedunggede_v0_warga_list");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return initialWarga;
  });

  const [loggedInCitizen, setLoggedInCitizen] = useState<Warga | null>(() => {
    const saved = localStorage.getItem("kedunggede_v0_logged_citizen");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return null;
  });

  const [isCitizenLoginModalOpen, setIsCitizenLoginModalOpen] = useState(false);
  const [isCitizenProfileModalOpen, setIsCitizenProfileModalOpen] = useState(false);

  // Master States with LocalStorage
  const [suratList, setSuratList] = useState<PengajuanSurat[]>(() => {
    const saved = localStorage.getItem("kedunggede_v0_surat_list");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return initialSurat;
  });

  const [kasList, setKasList] = useState<TransaksiKas[]>(() => {
    const saved = localStorage.getItem("kedunggede_v0_kas_list");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return initialKas;
  });

  const [iuranKKList, setIuranKKList] = useState<StatusIuranKK[]>(() => {
    const saved = localStorage.getItem("kedunggede_v0_iuran_list");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return initialIuranKK;
  });

  const [aspirasiList, setAspirasiList] = useState<AspirasiWarga[]>(() => {
    const saved = localStorage.getItem("kedunggede_v0_aspirasi_list");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return initialAspirasi;
  });

  const [pengumumanList, setPengumumanList] = useState<Pengumuman[]>(() => {
    const saved = localStorage.getItem("kedunggede_v0_pengumuman_list");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return initialPengumuman;
  });

  const [agendaList, setAgendaList] = useState<Agenda[]>(() => {
    const saved = localStorage.getItem("kedunggede_v0_agenda_list");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return initialAgenda;
  });
  const [jadwalRonda, setJadwalRonda] = useState<JadwalRonda[]>(() => {
    const saved = localStorage.getItem("kedunggede_v0_jadwal_ronda");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return initialJadwalRonda;
  });
  const [galeriList] = useState(initialGaleri);

  const [wilayahList, setWilayahList] = useState<WilayahRTRW[]>(() => {
    const saved = localStorage.getItem("kedunggede_v0_wilayah_list");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return initialWilayah;
  });

  // Clear legacy localStorage cache from previous demo state on initial mount
  useEffect(() => {
    const legacyKeys = [
      "kedunggede_warga_list",
      "kedunggede_surat_list",
      "kedunggede_kas_list",
      "kedunggede_iuran_list",
      "kedunggede_aspirasi_list",
      "kedunggede_pengumuman_list",
      "kedunggede_agenda_list",
      "kedunggede_logged_citizen",
      "kedunggede_jadwal_ronda",
    ];
    legacyKeys.forEach((key) => localStorage.removeItem(key));
  }, []);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("kedunggede_v0_admin_pass", adminPassword);
  }, [adminPassword]);

  useEffect(() => {
    localStorage.setItem("kedunggede_v0_jadwal_ronda", JSON.stringify(jadwalRonda));
  }, [jadwalRonda]);

  useEffect(() => {
    localStorage.setItem("kedunggede_v0_agenda_list", JSON.stringify(agendaList));
  }, [agendaList]);

  useEffect(() => {
    localStorage.setItem("kedunggede_v0_warga_list", JSON.stringify(wargaList));
  }, [wargaList]);

  useEffect(() => {
    if (loggedInCitizen) {
      localStorage.setItem("kedunggede_v0_logged_citizen", JSON.stringify(loggedInCitizen));
    } else {
      localStorage.removeItem("kedunggede_v0_logged_citizen");
    }
  }, [loggedInCitizen]);

  useEffect(() => {
    localStorage.setItem("kedunggede_v0_surat_list", JSON.stringify(suratList));
  }, [suratList]);

  useEffect(() => {
    localStorage.setItem("kedunggede_v0_kas_list", JSON.stringify(kasList));
  }, [kasList]);

  useEffect(() => {
    localStorage.setItem("kedunggede_v0_iuran_list", JSON.stringify(iuranKKList));
  }, [iuranKKList]);

  useEffect(() => {
    localStorage.setItem("kedunggede_v0_aspirasi_list", JSON.stringify(aspirasiList));
  }, [aspirasiList]);

  useEffect(() => {
    localStorage.setItem("kedunggede_v0_pengumuman_list", JSON.stringify(pengumumanList));
  }, [pengumumanList]);

  useEffect(() => {
    localStorage.setItem("kedunggede_v0_wilayah_list", JSON.stringify(wilayahList));
  }, [wilayahList]);

  // Modals
  const [isNewCitizenModalOpen, setIsNewCitizenModalOpen] = useState(false);

  // Handlers for Citizen Auth & Profile Updates
  const handleUpdateCitizen = (updatedCitizen: Warga) => {
    setWargaList((prev) =>
      prev.map((w) => (w.id === updatedCitizen.id ? updatedCitizen : w))
    );
    if (loggedInCitizen && loggedInCitizen.id === updatedCitizen.id) {
      setLoggedInCitizen(updatedCitizen);
    }
  };

  const handleChangeCitizenPassword = (citizenId: string, newPass: string) => {
    setWargaList((prev) =>
      prev.map((w) => (w.id === citizenId ? { ...w, password: newPass } : w))
    );
    if (loggedInCitizen && loggedInCitizen.id === citizenId) {
      setLoggedInCitizen((prev) => (prev ? { ...prev, password: newPass } : null));
    }
  };

  const handleChangeAdminPassword = (newPass: string) => {
    setAdminPassword(newPass);
  };

  // Handlers
  const handleAddWilayah = (newWilayahData: Omit<WilayahRTRW, "id">) => {
    const newW: WilayahRTRW = {
      ...newWilayahData,
      id: `wil_${Date.now()}`,
    };
    setWilayahList((prev) => [newW, ...prev]);
  };

  const handleDeleteWilayah = (id: string) => {
    setWilayahList((prev) => prev.filter((w) => w.id !== id));
  };

  // Handlers
  const handleAddSuratRequest = (
    newSuratData: Omit<PengajuanSurat, "id" | "kodeResi" | "tanggalPengajuan" | "status">
  ) => {
    const today = new Date();
    const dateStr = today.toISOString().split("T")[0];
    const monthStr = (today.getMonth() + 1).toString().padStart(2, "0");
    const yearStr = today.getFullYear().toString();
    const sequenceNumber = (suratList.length + 1).toString().padStart(3, "0");
    const resiCode = `SRT-${yearStr}${monthStr}-${sequenceNumber}`;

    const newSurat: PengajuanSurat = {
      ...newSuratData,
      id: `s_${Date.now()}`,
      kodeResi: resiCode,
      tanggalPengajuan: dateStr,
      status: "Menunggu Verifikasi",
    };

    setSuratList((prev) => [newSurat, ...prev]);
    return resiCode;
  };

  const handleAddWarga = (newWargaData: Omit<Warga, "id">) => {
    const newW: Warga = {
      ...newWargaData,
      id: `w_${Date.now()}`,
    };
    setWargaList((prev) => [newW, ...prev]);

    if (newWargaData.statusKepalaKeluarga) {
      setIuranKKList((prev) => [
        {
          noKK: newWargaData.noKK,
          namaKepalaKeluarga: newWargaData.nama,
          blokNo: newWargaData.blokNo,
          statusBulanIni: "Belum Bayar",
          nominalPerBulan: 60000,
          bulanTerakhirBayar: "Belum Pernah",
        },
        ...prev,
      ]);
    }
  };

  const handleApproveSurat = (id: string, catatanAdmin?: string) => {
    const sequenceNumber = (suratList.filter((s) => s.status === "Disetujui").length + 1)
      .toString()
      .padStart(2, "0");
    const todayStr = new Date().toISOString().split("T")[0];
    const nomorResmi = `470/${sequenceNumber}/RT.04-RW.08/VII/2026`;

    setSuratList((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: "Disetujui",
              nomorSuratResmi: nomorResmi,
              tanggalDisetujui: todayStr,
              catatanAdmin: catatanAdmin || "Surat telah disetujui & nomor terbit otomatis.",
            }
          : s
      )
    );
  };

  const handleRejectSurat = (id: string, catatanAdmin: string) => {
    setSuratList((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: "Ditolak",
              catatanAdmin: catatanAdmin,
            }
          : s
      )
    );
  };

  const handleAddKas = (newKasData: Omit<TransaksiKas, "id">) => {
    const newK: TransaksiKas = {
      ...newKasData,
      id: `k_${Date.now()}`,
    };
    setKasList((prev) => [newK, ...prev]);
  };

  const handleAddPengumuman = (pData: Omit<Pengumuman, "id">) => {
    const newP: Pengumuman = {
      ...pData,
      id: `p_${Date.now()}`,
    };
    setPengumumanList((prev) => [newP, ...prev]);
  };

  const handleAddAspirasi = (aData: Omit<AspirasiWarga, "id" | "tanggal" | "status">) => {
    const newA: AspirasiWarga = {
      ...aData,
      id: `a_${Date.now()}`,
      tanggal: new Date().toISOString().split("T")[0],
      status: "Menunggu",
    };
    setAspirasiList((prev) => [newA, ...prev]);
  };

  const handleRespondAspirasi = (id: string, tanggapan: string, status: AspirasiWarga["status"]) => {
    setAspirasiList((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              tanggapanAdmin: tanggapan,
              status: status,
              tanggalTanggapan: new Date().toISOString().split("T")[0],
            }
          : a
      )
    );
  };

  const handleToggleIuranStatus = (noKK: string) => {
    setIuranKKList((prev) =>
      prev.map((i) =>
        i.noKK === noKK
          ? {
              ...i,
              statusBulanIni: i.statusBulanIni === "Lunas" ? "Belum Bayar" : "Lunas",
              bulanTerakhirBayar: i.statusBulanIni === "Lunas" ? "Juni 2026" : "Juli 2026",
            }
          : i
      )
    );
  };

  const pendingSuratCount = suratList.filter(
    (s) => s.status === "Menunggu Verifikasi" || s.status === "Diproses RT"
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-500 selection:text-white antialiased">
      {/* Header */}
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        appMode={appMode}
        setAppMode={setAppMode}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        pendingSuratCount={pendingSuratCount}
        adminPassword={adminPassword}
        loggedInCitizen={loggedInCitizen}
        onOpenCitizenLoginModal={() => setIsCitizenLoginModalOpen(true)}
        onOpenCitizenProfileModal={() => setIsCitizenProfileModalOpen(true)}
        onLogoutCitizen={() => setLoggedInCitizen(null)}
      />

      {/* Main View Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {currentTab === "dashboard" && (
          <DashboardView
            wargaList={wargaList}
            suratList={suratList}
            kasList={kasList}
            pengumumanList={pengumumanList}
            agendaList={agendaList}
            jadwalRonda={jadwalRonda}
            setCurrentTab={setCurrentTab}
            onOpenTrackModal={() => setCurrentTab("surat")}
            onOpenNewCitizenModal={() => setIsNewCitizenModalOpen(true)}
            searchQuery={searchQuery}
          />
        )}

        {currentTab === "geografis" && (
          <GeografisView wilayahList={wilayahList} />
        )}

        {currentTab === "wilayah" && (
          <WilayahView
            wilayahList={wilayahList}
            onAddWilayah={handleAddWilayah}
            onDeleteWilayah={handleDeleteWilayah}
            searchQuery={searchQuery}
          />
        )}

        {currentTab === "surat" && (
          <LetterServiceView
            suratList={suratList}
            wargaList={wargaList}
            wilayahList={wilayahList}
            onAddSuratRequest={handleAddSuratRequest}
          />
        )}

        {currentTab === "keuangan" && (
          <FinanceView
            kasList={kasList}
            iuranKKList={iuranKKList}
            searchQuery={searchQuery}
          />
        )}

        {currentTab === "aspirasi" && (
          <ComplaintsView
            aspirasiList={aspirasiList}
            onAddAspirasi={handleAddAspirasi}
            searchQuery={searchQuery}
          />
        )}

        {currentTab === "agenda" && (
          <AgendaGalleryView
            agendaList={agendaList}
            jadwalRonda={jadwalRonda}
            galeriList={galeriList}
          />
        )}

        {currentTab === "admin" && (
          <AdminPanel
            wargaList={wargaList}
            suratList={suratList}
            kasList={kasList}
            iuranKKList={iuranKKList}
            pengumumanList={pengumumanList}
            aspirasiList={aspirasiList}
            wilayahList={wilayahList}
            adminPassword={adminPassword}
            onApproveSurat={handleApproveSurat}
            onRejectSurat={handleRejectSurat}
            onAddKas={handleAddKas}
            onAddPengumuman={handleAddPengumuman}
            onRespondAspirasi={handleRespondAspirasi}
            onToggleIuranStatus={handleToggleIuranStatus}
            onOpenNewCitizenModal={() => setIsNewCitizenModalOpen(true)}
            onAddWilayah={handleAddWilayah}
            onDeleteWilayah={handleDeleteWilayah}
            onChangeAdminPassword={handleChangeAdminPassword}
          />
        )}
      </main>

      {/* Citizen Login Modal */}
      <CitizenLoginModal
        isOpen={isCitizenLoginModalOpen}
        onClose={() => setIsCitizenLoginModalOpen(false)}
        wargaList={wargaList}
        onLoginSuccess={(citizen) => setLoggedInCitizen(citizen)}
        onRegisterCitizen={handleAddWarga}
      />

      {/* Citizen Profile & Data Editing Modal */}
      {loggedInCitizen && (
        <CitizenProfileModal
          isOpen={isCitizenProfileModalOpen}
          onClose={() => setIsCitizenProfileModalOpen(false)}
          citizen={loggedInCitizen}
          suratList={suratList}
          onUpdateCitizen={handleUpdateCitizen}
          onChangeCitizenPassword={handleChangeCitizenPassword}
        />
      )}

      {/* New Citizen Modal (Admin) */}
      <NewCitizenModal
        isOpen={isNewCitizenModalOpen}
        onClose={() => setIsNewCitizenModalOpen(false)}
        onAddWarga={handleAddWarga}
      />

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            © 2026 <strong className="text-slate-800">Smart Village RT 04 / RW 08 Kelurahan Asri</strong>. Hak Cipta Dilindungi.
          </p>
          <p className="text-slate-500">
            Sistem Informasi &amp; Layanan Mandiri Warga Digital
          </p>
        </div>
      </footer>
    </div>
  );
}
