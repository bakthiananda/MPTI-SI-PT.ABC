import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import { dummyTawaranKenaikan, getNamaPegawai } from '../../data/mockData';

export default function KonfirmasiKenaikanPage() {
  const [tawaran] = useState(dummyTawaranKenaikan[0]);
  const [keputusan, setKeputusan] = useState<'Setuju' | 'Tidak Setuju' | ''>('');
  const [alasan, setAlasan] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (<div><PageHeader title="Konfirmasi Kenaikan Jabatan" breadcrumb={['Kenaikan Jabatan', 'Konfirmasi']} />
      <div className="alert alert-success">Konfirmasi berhasil dikirim ke HRD. Keputusan: <strong>{keputusan}</strong></div></div>);
  }

  return (
    <div>
      <PageHeader title="Konfirmasi Kenaikan Jabatan" breadcrumb={['Kenaikan Jabatan', 'Konfirmasi']} />
      <div className="card" style={{ maxWidth: 600 }}>
        <div className="card-header"><h3>PT. ABC | Sistem Informasi Personalia | Karyawan</h3></div>
        <h4 style={{ marginBottom: 16 }}>Form Konfirmasi Kenaikan Jabatan</h4>
        <div className="card" style={{ background: '#f8fafc' }}>
          <h4 style={{ marginBottom: 12 }}>Data Tawaran Kenaikan Jabatan</h4>
          <table style={{ width: '100%' }}><tbody>
            <tr><td style={{ fontWeight: 600, width: 180, padding: '6px 0' }}>ID Karyawan</td><td>{tawaran.nip}</td></tr>
            <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Nama Karyawan</td><td>{getNamaPegawai(tawaran.nip)}</td></tr>
            <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Jabatan Saat Ini</td><td>{tawaran.jabatan_sekarang}</td></tr>
            <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Jabatan Ditawarkan</td><td>{tawaran.jabatan_tawaran}</td></tr>
            <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Tanggal Efektif</td><td>{tawaran.tanggal_efektif}</td></tr>
            <tr><td style={{ fontWeight: 600, padding: '6px 0' }}>Batas Konfirmasi</td><td>{tawaran.batas_konfirmasi}</td></tr>
          </tbody></table>
        </div>
        <div style={{ marginTop: 20 }}>
          <h4 style={{ marginBottom: 12 }}>Konfirmasi Karyawan</h4>
          <div className="form-group"><label className="required">Keputusan</label>
            <div style={{ display: 'flex', gap: 16 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}><input type="radio" name="keputusan" checked={keputusan === 'Setuju'} onChange={() => setKeputusan('Setuju')} /> Setuju</label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}><input type="radio" name="keputusan" checked={keputusan === 'Tidak Setuju'} onChange={() => setKeputusan('Tidak Setuju')} /> Tidak Setuju</label>
            </div>
          </div>
          <div className="form-group"><label>Alasan / Catatan</label><textarea className="form-control" rows={3} value={alasan} onChange={e => setAlasan(e.target.value)} placeholder={keputusan === 'Tidak Setuju' ? 'Wajib diisi jika memilih Tidak Setuju' : 'Opsional'} /></div>
        </div>
        <div className="btn-group"><button className="btn btn-outline">Batal</button>
          <button className="btn btn-primary" disabled={!keputusan || (keputusan === 'Tidak Setuju' && !alasan)} onClick={() => setSubmitted(true)}>Kirim Konfirmasi</button></div>
      </div>
    </div>
  );
}
