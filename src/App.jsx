import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';
import Login from './pages/Login';
import OTP from './pages/OTP';
import Dashboard from './pages/Dashboard';
import LiveOperations from './pages/LiveOperations';
import Fleet from './pages/Fleet';
import RoutesPage from './pages/Routes';
import { AuthContext } from './context/AuthContext';

// Protected Route wrapper to simulate authentication guard
const ProtectedRoute = ({ children }) => {
  const auth = useContext(AuthContext);
  if (!auth || !auth.isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  return children;
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication Gateway Flow */}
        <Route element={<AuthLayout />}>
          <Route path="/" element={<Login />} />
          <Route path="/otp" element={<OTP />} />
        </Route>

        {/* Protected Control Room Portal */}
        <Route 
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/live-operations" element={<LiveOperations />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/routes" element={<RoutesPage />} />
        </Route>

        {/* Catch All Redirection */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
