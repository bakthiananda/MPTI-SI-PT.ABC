import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { dummyKandidatPemecatan, getNamaPegawai, getJabatanPegawai } from '../../data/mockData';

export default function AnalisisPage() {
  const [data] = useState(dummyKandidatPemecatan);
  const [selected, setSelected] = useState<string[]>(['2611001']);
  const [catatan, setCatatan] = useState('');
  const [saved, setSaved] = useState(false);
  const toggleSelect = (nip: string) => { setSelected(prev => prev.includes(nip) ? prev.filter(n => n !== nip) : [...prev, nip]); };

  return (
    <div>
      <PageHeader title="Analisis Pegawai yang Dapat Dipecat" breadcrumb={['Pemecatan', 'Analisis']} />
      {saved && <div className="alert alert-success">Analisis berhasil disimpan!</div>}
      <div className="card">
        <div className="card-header"><h3>Personalia &gt; Pemecatan &gt; Analisis | HRD</h3></div>
        <div className="flex items-center gap-4" style={{ marginBottom: 16 }}>
          <div className="form-group" style={{ marginBottom: 0 }}><label>Periode Kinerja</label>
            <select className="form-control" defaultValue="Oktober 2026" style={{ width: 'auto' }}><option>Oktober 2026</option><option>November 2026</option></select></div>
          <div className="form-group" style={{ marginBottom: 0 }}><label>Divisi</label>
            <select className="form-control" defaultValue="Semua Divisi" style={{ width: 'auto' }}><option>Semua Divisi</option><option>Keuangan</option><option>Pemasaran</option></select></div>
          <button className="btn btn-primary btn-sm" style={{ marginTop: 20 }}>Tampilkan Rekap</button>
        </div>
        <h4 style={{ marginBottom: 12 }}>Rekap Kinerja Bulanan (dari Manager Divisi)</h4>
        <div className="table-wrapper"><table>
          <thead><tr><th>No</th><th>Kode Pegawai</th><th>Nama</th><th>Divisi</th><th>Skor Kinerja</th><th>Bulan di Bawah</th><th>Pilih</th></tr></thead>
          <tbody>{data.map((d, i) => (<tr key={d.nip} style={{ background: d.skor_kinerja < 60 ? '#fef2f2' : 'transparent' }}>
            <td>{String(i + 1).padStart(2, '0')}</td><td>{d.nip}</td><td>{getNamaPegawai(d.nip)}</td><td>{getJabatanPegawai(d.nip)}</td>
            <td><span style={{ color: d.skor_kinerja < 60 ? '#dc2626' : d.skor_kinerja < 70 ? '#d97706' : '#059669', fontWeight: 700 }}>{d.skor_kinerja}</span></td>
            <td>{d.bulan_di_bawah}</td><td><input type="checkbox" checked={selected.includes(d.nip)} onChange={() => toggleSelect(d.nip)} /></td></tr>))}</tbody>
        </table></div>
        <div className="form-group mt-4"><label>Catatan Analisis</label><textarea className="form-control" rows={3} value={catatan} onChange={e => setCatatan(e.target.value)} placeholder="Tuliskan alasan..." /></div>
        <p style={{ color: '#64748b', marginBottom: 12 }}>Dipilih: <strong>{selected.length}</strong> dari {data.length} pegawai</p>
        <div className="btn-group"><button className="btn btn-outline">Batal</button><button className="btn btn-primary" onClick={() => setSaved(true)}>Simpan Analisis</button><button className="btn btn-outline">Cetak Rekap</button></div>
      </div>
    </div>
  );
}
