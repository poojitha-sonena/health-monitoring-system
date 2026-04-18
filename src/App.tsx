import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Splash from './pages/Splash';
import Onboarding from './pages/Onboarding';
import ForgotPassword from './pages/ForgotPassword';
import NotFound from './pages/NotFound';

// Admin routes
import { AdminLayout } from './components/layout/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import HealthAlerts from './pages/admin/HealthAlerts';

// Doctor routes
import { DoctorLayout } from './components/layout/DoctorLayout';
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import DoctorAppointments from './pages/doctor/DoctorAppointments';
import DoctorChat from './pages/doctor/DoctorChat';
import DoctorProfile from './pages/doctor/DoctorProfile';
import Prescriptions from './pages/doctor/Prescriptions';

// Patient routes
import { PatientLayout } from './components/layout/PatientLayout';
import Dashboard from './pages/patient/Dashboard';
import Appointments from './pages/patient/Appointments';
import Chat from './pages/patient/Chat';
import Profile from './pages/patient/Profile';
import Reports from './pages/patient/Reports';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Index />} />
        <Route path="/splash" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Admin routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="alerts" element={<HealthAlerts />} />
        </Route>

        {/* Doctor routes */}
        <Route path="/doctor" element={<DoctorLayout />}>
          <Route index element={<DoctorDashboard />} />
          <Route path="appointments" element={<DoctorAppointments />} />
          <Route path="chat" element={<DoctorChat />} />
          <Route path="profile" element={<DoctorProfile />} />
          <Route path="prescriptions" element={<Prescriptions />} />
        </Route>

        {/* Patient routes */}
        <Route path="/patient" element={<PatientLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="chat" element={<Chat />} />
          <Route path="profile" element={<Profile />} />
          <Route path="reports" element={<Reports />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;