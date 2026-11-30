// ============================================================
// DataContext - Shared state management untuk seluruh aplikasi
// Data disimpan di React state (hilang saat refresh).
// Fail-safe: Jika context tidak tersedia, return data kosong.
// ============================================================

import { createContext, useContext, useState, type ReactNode } from 'react';
import type {
  CalonPegawai,
  VerifikasiCalon,
  HasilUjian,
  SesiWawancara,
  HasilWawancara,
  DokumenTambahan,
  SKPegawaiBaru,
  Pegawai,
  TawaranKenaikanJabatan,
  KandidatPemecatan,
} from '../types';
import {
  dummyCalonPegawai,
  dummyVerifikasi,
  dummyHasilUjian,
  dummySesiWawancara,
  dummyHasilWawancara,
  dummySKPegawai,
  dummyPegawai,
  dummyTawaranKenaikan,
  dummyKandidatPemecatan,
} from '../data/mockData';

// === Interface untuk semua data & actions ===
interface DataContextType {
  // Data
  calonPegawai: CalonPegawai[];
  verifikasi: VerifikasiCalon[];
  hasilUjian: HasilUjian[];
  sesiWawancara: SesiWawancara[];
  hasilWawancara: HasilWawancara[];
  dokumenTambahan: DokumenTambahan[];
  skPegawai: SKPegawaiBaru[];
  pegawai: Pegawai[];
  tawaranKenaikan: TawaranKenaikanJabatan[];
  kandidatPemecatan: KandidatPemecatan[];

  // Actions - Lowongan
  tambahCalonPegawai: (calon: CalonPegawai) => void;
  updateVerifikasi: (data: VerifikasiCalon[]) => void;
  tambahHasilUjian: (hasil: HasilUjian) => void;
  updateHasilUjian: (data: HasilUjian[]) => void;
  tambahSesiWawancara: (sesi: SesiWawancara) => void;
  updateHasilWawancara: (data: HasilWawancara[]) => void;
  tambahDokumenTambahan: (dok: DokumenTambahan) => void;
  updateSKPegawai: (data: SKPegawaiBaru[]) => void;

  // Actions - Pegawai
  tambahPegawai: (p: Pegawai) => void;
  hapusPegawai: (nip: string) => void;

  // Actions - Kenaikan
  updateTawaranKenaikan: (data: TawaranKenaikanJabatan[]) => void;

  // Actions - Pemecatan
  updateKandidatPemecatan: (data: KandidatPemecatan[]) => void;

  // Helpers
  getNamaCalon: (nik: string) => string;
  getNamaPegawai: (nip: string) => string;
  getJabatanPegawai: (nip: string) => string;
  getCalonByNik: (nik: string) => CalonPegawai | undefined;
}

const DataContext = createContext<DataContextType | null>(null);

// === Hook untuk akses data - fail-safe ===
export function useData(): DataContextType {
  const ctx = useContext(DataContext);
  if (!ctx) {
    // Fail-safe: return empty data jika context belum ready
    console.warn('useData() called outside DataProvider, returning empty data');
    return {
      calonPegawai: [], verifikasi: [], hasilUjian: [], sesiWawancara: [],
      hasilWawancara: [], dokumenTambahan: [], skPegawai: [], pegawai: [],
      tawaranKenaikan: [], kandidatPemecatan: [],
      tambahCalonPegawai: () => {}, updateVerifikasi: () => {},
      tambahHasilUjian: () => {}, updateHasilUjian: () => {},
      tambahSesiWawancara: () => {}, updateHasilWawancara: () => {},
      tambahDokumenTambahan: () => {}, updateSKPegawai: () => {},
      tambahPegawai: () => {}, hapusPegawai: () => {},
      updateTawaranKenaikan: () => {}, updateKandidatPemecatan: () => {},
      getNamaCalon: () => 'N/A', getNamaPegawai: () => 'N/A',
      getJabatanPegawai: () => 'N/A', getCalonByNik: () => undefined,
    };
  }
  return ctx;
}

// === Provider ===
export function DataProvider({ children }: { children: ReactNode }) {
  const [calonPegawai, setCalonPegawai] = useState<CalonPegawai[]>(dummyCalonPegawai);
  const [verifikasi, setVerifikasi] = useState<VerifikasiCalon[]>(dummyVerifikasi);
  const [hasilUjian, setHasilUjian] = useState<HasilUjian[]>(dummyHasilUjian);
  const [sesiWawancara, setSesiWawancara] = useState<SesiWawancara[]>(dummySesiWawancara);
  const [hasilWawancara, setHasilWawancara] = useState<HasilWawancara[]>(dummyHasilWawancara);
  const [dokumenTambahan, setDokumenTambahan] = useState<DokumenTambahan[]>([]);
  const [skPegawai, setSKPegawai] = useState<SKPegawaiBaru[]>(dummySKPegawai);
  const [pegawai, setPegawai] = useState<Pegawai[]>(dummyPegawai);
  const [tawaranKenaikan, setTawaranKenaikan] = useState<TawaranKenaikanJabatan[]>(dummyTawaranKenaikan);
  const [kandidatPemecatan, setKandidatPemecatan] = useState<KandidatPemecatan[]>(dummyKandidatPemecatan);

  // === Actions ===
  const tambahCalonPegawai = (calon: CalonPegawai) => {
    setCalonPegawai(prev => {
      if (prev.some(c => c.nik === calon.nik)) return prev; // prevent duplicate
      return [...prev, calon];
    });
    // Otomatis buat entry verifikasi untuk calon baru
    setVerifikasi(prev => {
      if (prev.some(v => v.nik === calon.nik)) return prev;
      return [...prev, {
        nik: calon.nik,
        ada_ktp: true, ada_ijazah: true, ada_cv: true, ada_surat_lamaran: true,
        status_verifikasi: 'Menunggu' as const,
      }];
    });
  };

  const tambahHasilUjian = (hasil: HasilUjian) => {
    setHasilUjian(prev => [...prev, hasil]);
  };

  const tambahSesiWawancara = (sesi: SesiWawancara) => {
    setSesiWawancara(prev => [...prev, sesi]);
  };

  const tambahDokumenTambahan = (dok: DokumenTambahan) => {
    setDokumenTambahan(prev => [...prev, dok]);
  };

  const tambahPegawai = (p: Pegawai) => {
    setPegawai(prev => {
      if (prev.some(pg => pg.nip === p.nip)) return prev;
      return [...prev, p];
    });
  };

  const hapusPegawai = (nip: string) => {
    setPegawai(prev => prev.filter(p => p.nip !== nip));
  };

  // === Helpers ===
  const getNamaCalon = (nik: string) => calonPegawai.find(c => c.nik === nik)?.nama_lengkap ?? 'N/A';
  const getNamaPegawai = (nip: string) => pegawai.find(p => p.nip === nip)?.nama ?? 'N/A';
  const getJabatanPegawai = (nip: string) => pegawai.find(p => p.nip === nip)?.jabatan ?? 'N/A';
  const getCalonByNik = (nik: string) => calonPegawai.find(c => c.nik === nik);

  const value: DataContextType = {
    calonPegawai, verifikasi, hasilUjian, sesiWawancara,
    hasilWawancara, dokumenTambahan, skPegawai, pegawai,
    tawaranKenaikan, kandidatPemecatan,
    tambahCalonPegawai, updateVerifikasi: setVerifikasi,
    tambahHasilUjian, updateHasilUjian: setHasilUjian,
    tambahSesiWawancara, updateHasilWawancara: setHasilWawancara,
    tambahDokumenTambahan, updateSKPegawai: setSKPegawai,
    tambahPegawai, hapusPegawai,
    updateTawaranKenaikan: setTawaranKenaikan,
    updateKandidatPemecatan: setKandidatPemecatan,
    getNamaCalon, getNamaPegawai, getJabatanPegawai, getCalonByNik,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
