import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

// Pages
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ReceptionistDashboard from './pages/ReceptionistDashboard';

// Doctor Pages
import DoctorDashboard from './pages/DoctorDashboard';
import DoctorAddRecord from './pages/DoctorAddRecord';

// Patient Pages
import PatientDashboardHome from './pages/PatientDashboardHome';
import PatientAppointments from './pages/PatientAppointments';
import PatientBookAppointment from './pages/PatientBookAppointment';
import PatientPrescriptions from './pages/PatientPrescriptions';
import PatientReports from './pages/PatientReports';

// Root redirect based on role
const RoleRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  
  switch (user.role) {
    case 'admin': return <Navigate to="/admin" />;
    case 'receptionist': return <Navigate to="/receptionist" />;
    case 'doctor': return <Navigate to="/doctor" />;
    case 'patient': return <Navigate to="/patient" />;
    default: return <Navigate to="/login" />;
  }
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
            
            {/* Receptionist Routes */}
            <Route path="/receptionist" element={<ProtectedRoute allowedRoles={['receptionist']}><ReceptionistDashboard /></ProtectedRoute>} />

            {/* Doctor Routes */}
            <Route path="/doctor" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorDashboard /></ProtectedRoute>} />
            <Route path="/doctor/record/:appointmentId" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorAddRecord /></ProtectedRoute>} />

            {/* Patient Routes */}
            <Route path="/patient" element={<ProtectedRoute allowedRoles={['patient']}><PatientDashboardHome /></ProtectedRoute>} />
            <Route path="/patient/appointments" element={<ProtectedRoute allowedRoles={['patient']}><PatientAppointments /></ProtectedRoute>} />
            <Route path="/patient/book" element={<ProtectedRoute allowedRoles={['patient']}><PatientBookAppointment /></ProtectedRoute>} />
            <Route path="/patient/prescriptions" element={<ProtectedRoute allowedRoles={['patient']}><PatientPrescriptions /></ProtectedRoute>} />
            <Route path="/patient/reports" element={<ProtectedRoute allowedRoles={['patient']}><PatientReports /></ProtectedRoute>} />

            {/* Default Route */}
            <Route path="/" element={<RoleRedirect />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Layout>
      </AuthProvider>
    </Router>
  );
}

export default App;
