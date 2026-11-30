// import * as dz from 'drizzle-orm/sqlite-core';
import { integer, text, blob, sqliteTable, foreignKey, } from 'drizzle-orm/sqlite-core';

type AcceptanceStatus = 'tolak' | 'terima';

// Candidates
export const candidates = sqliteTable(
    'CalonPegawai', {
    nik: text().notNull(),
    nama: text().notNull(),
    email: text().notNull(),
    no_hp: text().notNull(),
    posisi_pilihan: text().notNull(),
    unggah_ktp: blob({ mode: 'buffer' }),
    unggah_ijazah: blob({ mode: 'buffer' }),
    unggah_cv: blob({ mode: 'buffer' }),
    unggah_surat_lamaran: blob({ mode: 'buffer' }),
});

export const candidateVerifications = sqliteTable(
    'VerifikasiCalon', {
    nik: text().references(() => candidates.nik, { onDelete: 'cascade' }),
    ada_ktp: integer({ mode: 'boolean' }),
    ada_ijazah: integer({ mode: 'boolean' }),
    ada_cv: integer({ mode: 'boolean' }),
    ada_surat_lamaran: integer({ mode: 'boolean' }),
    status_verifikasi: text().$type<AcceptanceStatus>().notNull(),
});

export const candidateCredentials = sqliteTable(
    'KredensialUjian', {
    nomor_peserta: integer().primaryKey(),
    nik: text().references(() => candidates.nik),
    password: text().notNull(),
});

export const candidateResults = sqliteTable(
    'HasilUjian', {
    nomor_peserta: integer().notNull(),
    nik: text().notNull(),
    nilai: integer().notNull(),
    status_seleksi: text().$type<AcceptanceStatus>().notNull(),
}, (table) => [
    foreignKey({
        columns: [table.nomor_peserta, table.nik],
        foreignColumns: [candidateCredentials.nomor_peserta, candidates.nik],
    })
]);

// Interviews
export const interviewSessions = sqliteTable(
    'SesiWawancara', {
    id: integer().primaryKey({ autoIncrement: true }),
    nama: text().notNull(),
    tanggal: text().notNull(),
    jam_mulai: integer().notNull(),
    jam_selesai: integer().notNull(),
    tautan: text(),
    kapasitas: integer().notNull(),
});

export const interviewMembers = sqliteTable(
    'AnggotaWawancara', {
    id_sesi: integer().notNull(),
    nik: text().notNull(),
}, (table) => [
    foreignKey({
        columns: [table.id_sesi, table.nik],
        foreignColumns: [interviewSessions.id, candidates.nik],
    })
]);

export const interviewInterviewers = sqliteTable(
    'Pewawancara', {
    id_sesi: integer().notNull(),
    nip: text().notNull(),
}, (table) => [
    foreignKey({
        columns: [table.id_sesi, table.nip],
        foreignColumns: [interviewSessions.id, employees.nip],
    })
]);

export const interviewResults = sqliteTable(
    'HasilWawancara', {
    id_sesi: integer().notNull(),
    nik_peserta: text().notNull(),
    nip_pewawancara: text().notNull(),
    transkrip: text().notNull(),
    catatan_pewawancara: text(),
    nilai: integer().notNull(),
    keputusan: text().$type<AcceptanceStatus>().notNull(),
});

export const candidateExtraDocuments = sqliteTable(
    'DokumenTambahan', {
    nik: text().references(() => candidates.nik),
    unggah_kk: blob({ mode: 'buffer' }),
    no_rekening: text(),
    nama_bank: text(),
    npwp: text(),
});

export const newEmployeeNotices = sqliteTable(
    'SKPegawaiBaru', {
    nomor_sk: integer().primaryKey({ autoIncrement: true }),
    nik: text().notNull(),
    nip: text().notNull(),
    nama: text().notNull(),
    jabatan: text().notNull(),
    tanggal_masuk: text().notNull(),
    // status_validasi
});

// Active Employees
export const employees = sqliteTable(
    'Pegawai', {
    nip: text().primaryKey(),
    nik: text().notNull(),
    nama: text().notNull(),
    jenis_kelamin: text().$type<"m" | "f">().notNull(),
    tanggal_lahir: text().notNull(),
    status_pernikahan: text().$type<"belum" | "sudah">().notNull(),
    kk: text().notNull(),
    pendidikan_terakhir: text().notNull(),
    jabatan: text().notNull(),
    tanggal_masuk: text().notNull(),
    password: text().notNull(),
});

export const employeeAttachments = sqliteTable(
    'LampiranPegawai', {
    nip: text().references(() => employees.nip),
    unggah_ktp: blob({ mode: 'buffer' }).notNull(),
    unggah_kk: blob({ mode: 'buffer' }).notNull(),
    unggah_ijazah: blob({ mode: 'buffer' }).notNull(),
});

export const employeePromotionOffers = sqliteTable(
    'TawaranKenaikanJabatan', {
    nip: text().references(() => employees.nip),
    jabatan_sekarang: text().notNull(),
    jabatan_tawaran: text().notNull(),
    batas_konfirmasi: text().notNull(),
    tanggal_efektif: text().notNull(),
    gaji_pokok_baru: integer().notNull(),
    status_persetujuan: text().$type<AcceptanceStatus>().notNull(),
    alasan_persetujuan: text(),
    validasi: text().$type<AcceptanceStatus>().notNull(),
    catatan_validasi: text(),
});

// Employee Terminations
export const terminationCandidates = sqliteTable(
    'KandidatPemecatan', {
    nip: text().notNull(),
    skor_kinerja: integer().notNull(),
});

export const terminations = sqliteTable(
    'SKPemecatan', {
    id_sk: integer().primaryKey({ autoIncrement: true }),
    // This needs to reference BOTH employees.nip AND pastEmployees.nip somehow
    nip: text().notNull(),
    tanggal_dibuat: text().notNull(),
    tanggal_efektif: text().notNull(),
    tenggat_tanggapan: text().notNull(),
    alasan: text().notNull(),
});

export const pastEmployees = sqliteTable(
    'PegawaiLalu', {
    nip: text().primaryKey(),
    nik: text().notNull(),
    nama: text().notNull(),
    tanggal_masuk: text().notNull(),
    jabatan_terakhir: text().notNull(),
    alasan_pemecatan: text().notNull(),
    tanggal_pemecatan: text().notNull(),
});
