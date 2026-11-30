import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import StatusBadge from '../../components/ui/StatusBadge';
import { getNamaPegawai, getJabatanPegawai, dummyPegawai } from '../../data/mockData';

export default function ProsesPemecatanPage() {
  const [kodePegawai, setKodePegawai] = useState('');
  const [found, setFound] = useState(false);
  const [konfirmasi, setKonfirmasi] = useState(false);
  const [processed, setProcessed] = useState(false);
  const handleSearch = () => { setFound(dummyPegawai.some(p => p.nip === kodePegawai)); setKonfirmasi(false); setProcessed(false); };

  if (processed) {
    return (<div><PageHeader title="Pecat Pegawai dari Sistem" breadcrumb={['Pemecatan', 'Proses']} />
      <div className="alert alert-warning">Pegawai {getNamaPegawai(kodePegawai)} ({kodePegawai}) telah dinonaktifkan. Status: Nonaktif. Akses: Dicabut.</div>
      <button className="btn btn-outline" onClick={() => { setProcessed(false); setFound(false); setKodePegawai(''); }}>Proses Pegawai Lain</button></div>);
  }

  return (
    <div>
      <PageHeader title="Pecat Pegawai dari Sistem" breadcrumb={['Pemecatan', 'Proses']} />
      <div className="card" style={{ maxWidth: 600 }}>
        <div className="card-header"><h3>Personalia &gt; Pemecatan &gt; Pecat Pegawai | HRD</h3></div>
        <div className="flex gap-2 items-center" style={{ marginBottom: 16 }}>
          <div className="form-group" style={{ marginBottom: 0, flex: 1 }}><label>Kode Pegawai</label>
            <input className="form-control" value={kodePegawai} onChange={e => setKodePegawai(e.target.value)} placeholder="Masukkan NIP" /></div>
          <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={handleSearch}>Cari</button>
        </div>
        {found && (<>
          <div className="card" style={{ background: '#f8fafc' }}>
            <h4 style={{ marginBottom: 12 }}>Data Pegawai</h4>
            <table style={{ width: '100%' }}><tbody>
              <tr><td style={{ fontWeight: 600, width: 180, padding: '6px 0' }}>Nama</td><td>{getNamaPegawai(kodePegawai)}</td></tr>
              <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Jabatan</td><td>{getJabatanPegawai(kodePegawai)}</td></tr>
              <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Status</td><td><StatusBadge status="Aktif" /></td></tr>
            </tbody></table>
          </div>
          <div className="card mt-4" style={{ background: '#fef2f2', border: '1px solid #fca5a5' }}>
            <h4 style={{ marginBottom: 12, color: '#991b1b' }}>Proses Pemecatan</h4>
            <table style={{ width: '100%' }}><tbody>
              <tr><td style={{ fontWeight: 600, width: 180, padding: '6px 0' }}>No. Surat</td><td>SP-0001/HRD/2026</td></tr>
              <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Tgl. Pemecatan</td><td>30/11/2026</td></tr>
              <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Status Setelah</td><td><StatusBadge status="Nonaktif" /></td></tr>
              <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Akses Sistem</td><td><span className="badge badge-danger">Dicabut</span></td></tr>
            </tbody></table>
          </div>
          <div className="form-group mt-4"><label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
            <input type="checkbox" checked={konfirmasi} onChange={e => setKonfirmasi(e.target.checked)} /> Pemecatan telah disetujui Petinggi Perusahaan dan data sudah benar</label></div>
          <div className="btn-group"><button className="btn btn-outline">Batal</button><button className="btn btn-danger" disabled={!konfirmasi} onClick={() => setProcessed(true)}>Proses Pemecatan</button></div>
        </>)}
        {kodePegawai && !found && (<div className="empty-state"><div className="icon">?</div><p>Pegawai dengan kode "{kodePegawai}" tidak ditemukan.</p></div>)}
      </div>
    </div>
  );
}
