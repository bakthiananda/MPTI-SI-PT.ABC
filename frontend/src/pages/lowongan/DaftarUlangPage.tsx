import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { useData } from '../../data/DataContext';
import { daftarBank } from '../../data/mockData';

export default function DaftarUlangPage() {
  const { tambahDokumenTambahan } = useData();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ no_rekening: '', nama_bank: '', npwp: '', konfirmasi: false });

  const handleSubmit = () => {
    tambahDokumenTambahan({
      nik: '0000000000000000', // placeholder, normally from logged-in user
      no_rekening: form.no_rekening,
      nama_bank: form.nama_bank,
      npwp: form.npwp || undefined,
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (<div><PageHeader title="Upload Dokumen Tambahan" breadcrumb={['Lowongan Kerja', 'Daftar Ulang']} />
      <div className="alert alert-success">Dokumen daftar ulang berhasil dikirim! Data akan direkap oleh Divisi HRD.</div>
      <button className="btn btn-outline" onClick={() => { setSubmitted(false); setForm({ no_rekening: '', nama_bank: '', npwp: '', konfirmasi: false }); }}>Kembali</button></div>);
  }

  return (
    <div>
      <PageHeader title="Upload Dokumen Tambahan (Daftar Ulang)" breadcrumb={['Lowongan Kerja', 'Daftar Ulang']} />
      <div className="card" style={{ maxWidth: 550 }}>
        <div className="card-header"><h3>Sistem Personalia PT. ABC | Daftar Ulang</h3></div>
        <div className="form-row">
          <div className="form-group"><label>Nomor Peserta</label><input className="form-control" value="P-0001" disabled /><span className="form-hint">Terisi otomatis</span></div>
          <div className="form-group"><label>Nama Peserta</label><input className="form-control" value="Ucok" disabled /><span className="form-hint">Terisi otomatis</span></div>
        </div>
        <div className="form-group"><label className="required">Unggah Kartu Keluarga (KK)</label><input className="form-control" type="file" accept=".pdf,.jpg,.jpeg" /><span className="form-hint">PDF/JPG, maks. 2 MB</span></div>
        <div className="form-group"><label className="required">Nomor Rekening</label><input className="form-control" value={form.no_rekening} onChange={e => setForm(p => ({ ...p, no_rekening: e.target.value }))} placeholder="Nomor rekening" maxLength={12} /><span className="form-hint">x[12]</span></div>
        <div className="form-group"><label className="required">Nama Bank</label>
          <select className="form-control" value={form.nama_bank} onChange={e => setForm(p => ({ ...p, nama_bank: e.target.value }))}>
            <option value="">Pilih bank</option>{daftarBank.map(b => <option key={b} value={b}>{b}</option>)}</select></div>
        <div className="form-group"><label>NPWP (opsional)</label><input className="form-control" value={form.npwp} onChange={e => setForm(p => ({ ...p, npwp: e.target.value }))} placeholder="Nomor NPWP" maxLength={25} /></div>
        <div className="form-group"><label className="required" style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}><input type="checkbox" checked={form.konfirmasi} onChange={e => setForm(p => ({ ...p, konfirmasi: e.target.checked }))} /> Saya bersedia bergabung dan data di atas benar</label></div>
        <div className="btn-group"><button className="btn btn-outline">Batal</button><button className="btn btn-primary" disabled={!form.konfirmasi} onClick={handleSubmit}>Kirim Daftar Ulang</button></div>
      </div>
    </div>
  );
}
