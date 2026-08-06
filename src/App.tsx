import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import PatientDashboard from './pages/PatientDashboard';
import TherapistDashboard from './pages/TherapistDashboard';
import TelemedicineSession from './pages/TelemedicineSession';
import AICoach from './pages/AICoach';
import Patients from './pages/Patients';
import Settings from './pages/Settings';

// Helper component to synchronize routing redirects when role updates
function RoleNavigator({ role }: { role: 'patient' | 'therapist' }) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // If the path is root, redirect based on role
    if (location.pathname === '/') {
      if (role === 'patient') {
        navigate('/dashboard', { replace: true });
      } else {
        navigate('/therapist', { replace: true });
      }
    }
  }, [role, location.pathname, navigate]);

  return null;
}

function MainLayout() {
  const [role, setRole] = useState<'patient' | 'therapist'>('patient');
  const navigate = useNavigate();
  const location = useLocation();

  const handleRoleChange = (newRole: 'patient' | 'therapist') => {
    setRole(newRole);
    if (newRole === 'patient') {
      navigate('/dashboard');
    } else {
      navigate('/therapist');
    }
  };

  // Sync role based on pathname if direct link was accessed
  useEffect(() => {
    if (location.pathname.startsWith('/therapist') || location.pathname.startsWith('/patients')) {
      setRole('therapist');
    } else if (location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/coach')) {
      setRole('patient');
    }
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen bg-[#F8F8FF] font-sans">
      <Sidebar role={role} onRoleChange={handleRoleChange} />
      <RoleNavigator role={role} />

      <main className="flex-1 w-full p-4 lg:p-8 overflow-y-auto pt-16 lg:pt-8 max-w-[1600px] mx-auto">
        <Routes>
          <Route path="/" element={<Navigate to={role === 'patient' ? '/dashboard' : '/therapist'} replace />} />
          <Route path="/dashboard" element={<PatientDashboard />} />
          <Route path="/therapist" element={<TherapistDashboard />} />
          <Route path="/session/:id" element={<TelemedicineSession />} />
          <Route path="/coach" element={<AICoach />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout />
    </BrowserRouter>
  );
}
