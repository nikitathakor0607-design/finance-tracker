import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Login from './pages/Login';
import PrivacyPolicy from './pages/PrivacyPolicy'; // આ ઇમ્પોર્ટ કરો
import TermsOfService from './pages/Terms'; // આ ઇમ્પોર્ટ કરો
import ProtectedRoute from './components/ProtectedRoute';
import './styles/animations.css';
function App() {
  return (
    <Routes>
      {/* Public Route */}
      <Route path="/login" element={<Login />} />

      {/* Protected Layout Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          
          {/* ✅ સેટિંગ્સ પેજની લિંક્સ માટે આ નવા પાથ ઉમેર્યા */}
          <Route path="privacy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<TermsOfService />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;