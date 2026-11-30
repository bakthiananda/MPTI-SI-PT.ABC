import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import ErrorBoundary from '../ui/ErrorBoundary';

export default function MainLayout() {
  const [role, setRole] = useState<'calon_karyawan' | 'karyawan' | 'hrd'>('hrd');

  return (
    <div className="app-layout">
      <Sidebar role={role} onRoleChange={setRole} />
      <main className="main-content">
        <div style={{ marginBottom: 12 }}>
          <span className="badge badge-info" style={{ fontSize: '0.8rem', padding: '4px 12px' }}>
            {role === 'hrd' && 'Login: HRD (Admin)'}
            {role === 'karyawan' && 'Login: Karyawan / Pegawai'}
            {role === 'calon_karyawan' && 'Login: Calon Karyawan'}
          </span>
        </div>
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
    </div>
  );
}
