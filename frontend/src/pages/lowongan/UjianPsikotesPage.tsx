import { useState, useEffect, useRef } from 'react';
import PageHeader from '../../components/ui/PageHeader';

const TOTAL_SOAL = 40;
const WAKTU_MENIT = 45;

export default function UjianPsikotesPage() {
  const [currentSoal, setCurrentSoal] = useState(1);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(WAKTU_MENIT * 60);
  const [submitted, setSubmitted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { if (timerRef.current) clearInterval(timerRef.current); setSubmitted(true); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60); const sec = s % 60;
    return String(h).padStart(2,'0') + ':' + String(m).padStart(2,'0') + ':' + String(sec).padStart(2,'0');
  };

  if (submitted) {
    const answered = Object.keys(answers).length;
    return (
      <div>
        <PageHeader title="Ujian Psikotes Online" breadcrumb={['Lowongan Kerja', 'Ujian Psikotes']} />
        <div className="alert alert-success">Ujian selesai! Anda menjawab {answered} dari {TOTAL_SOAL} soal.</div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Ujian Psikotes Online" breadcrumb={['Lowongan Kerja', 'Ujian Psikotes']} />
      <div className="card" style={{ maxWidth: 700 }}>
        <div className="card-header">
          <h3>Ujian Psikotes Online | PT. ABC Cabang Padang</h3>
          <span className="badge badge-warning" style={{ fontSize: '0.9rem', padding: '6px 12px' }}>Sisa waktu {formatTime(timeLeft)}</span>
        </div>
        <p style={{ marginBottom: 16, color: '#64748b' }}>Peserta: P-0001 - Ucok (login dengan kredensial ujian)</p>
        <div style={{ marginBottom: 24 }}>
          <h4 style={{ marginBottom: 12 }}>Soal {currentSoal} dari {TOTAL_SOAL}</h4>
          <p style={{ marginBottom: 16, padding: 16, background: '#f8fafc', borderRadius: 8 }}>
            Teks pertanyaan psikotes nomor {currentSoal} ditampilkan di sini.
          </p>
          {['A', 'B', 'C', 'D'].map(opt => (
            <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', cursor: 'pointer',
              background: answers[currentSoal] === opt ? '#dbeafe' : 'transparent', borderRadius: 6, marginBottom: 4 }}>
              <input type="radio" name={'soal-' + currentSoal} checked={answers[currentSoal] === opt}
                onChange={() => setAnswers(prev => ({ ...prev, [currentSoal]: opt }))} />
              <span>{opt}. Pilihan jawaban {opt}</span>
            </label>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button className="btn btn-outline" disabled={currentSoal === 1} onClick={() => setCurrentSoal(prev => Math.max(1, prev - 1))}>Sebelumnya</button>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', maxWidth: 300 }}>
            {Array.from({ length: Math.min(10, TOTAL_SOAL) }, (_, i) => i + 1).map(n => (
              <button key={n} className="btn btn-sm"
                style={{ background: n === currentSoal ? '#1e40af' : answers[n] ? '#10b981' : '#e2e8f0',
                  color: n === currentSoal || answers[n] ? 'white' : '#1e293b', minWidth: 32 }}
                onClick={() => setCurrentSoal(n)}>{n}</button>
            ))}
            {TOTAL_SOAL > 10 && <span style={{ padding: '4px 8px' }}>... {TOTAL_SOAL}</span>}
          </div>
          <button className="btn btn-outline" disabled={currentSoal === TOTAL_SOAL} onClick={() => setCurrentSoal(prev => Math.min(TOTAL_SOAL, prev + 1))}>Selanjutnya</button>
        </div>
        <div className="btn-group" style={{ justifyContent: 'flex-end', marginTop: 24 }}>
          <button className="btn btn-primary" onClick={() => { if (timerRef.current) clearInterval(timerRef.current); setSubmitted(true); }}>Selesai dan Kirim</button>
        </div>
      </div>
    </div>
  );
}
