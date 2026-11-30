import PageHeader from '../../components/ui/PageHeader';
import { useData } from '../../data/DataContext';

export default function DashboardPage() {
  const { calonPegawai, pegawai, tawaranKenaikan, kandidatPemecatan } = useData();

  return (
    <div>
      <PageHeader title="Dashboard" breadcrumb={['Sistem Personalia', 'Dashboard']} />
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{calonPegawai.length}</div>
          <div className="stat-label">Calon Pegawai</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{pegawai.length}</div>
          <div className="stat-label">Pegawai Aktif</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{tawaranKenaikan.length}</div>
          <div className="stat-label">Tawaran Kenaikan</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{kandidatPemecatan.filter(k => k.keputusan_atasan === 'Akan Dipecat').length}</div>
          <div className="stat-label">Kandidat Pemecatan</div>
        </div>
      </div>
      <div className="card">
        <div className="card-header"><h3>Selamat Datang di Sistem Personalia PT. ABC</h3></div>
        <p style={{ color: '#64748b', marginBottom: 16 }}>Sistem ini mengelola proses personalia termasuk:</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
          <div className="card" style={{ borderLeft: '4px solid #3b82f6' }}>
            <h4 style={{ marginBottom: 8 }}>Lowongan Kerja</h4>
            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Upload dokumen, verifikasi, ujian psikotes, wawancara, daftar ulang, dan penerbitan SK pegawai baru.</p>
          </div>
          <div className="card" style={{ borderLeft: '4px solid #10b981' }}>
            <h4 style={{ marginBottom: 8 }}>Kenaikan Jabatan</h4>
            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Tawaran kenaikan jabatan, konfirmasi karyawan, rekap persetujuan, dan validasi SK kenaikan.</p>
          </div>
          <div className="card" style={{ borderLeft: '4px solid #ef4444' }}>
            <h4 style={{ marginBottom: 8 }}>Pemecatan</h4>
            <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Analisis kinerja, early notice, proses pemecatan, dan arsip pegawai masa lalu.</p>
          </div>
        </div>
      </div>
      <div className="card">
        <div className="card-header"><h3>Pegawai Aktif</h3></div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>No</th><th>NIP</th><th>Nama</th><th>Jabatan</th><th>Tanggal Masuk</th></tr></thead>
            <tbody>
              {pegawai.map((p, i) => (
                <tr key={p.nip}>
                  <td>{String(i + 1).padStart(2, '0')}</td>
                  <td>{p.nip}</td><td>{p.nama}</td><td>{p.jabatan}</td><td>{p.tanggal_masuk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
