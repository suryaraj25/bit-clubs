import React from 'react';
import { AppProvider, useApp } from './store';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { SuperAdminDashboard } from './pages/SuperAdminDashboard';
import { ClubAdminDashboard } from './pages/ClubAdminDashboard';
import { StudentDashboard } from './pages/StudentDashboard';
import { Chatbot } from './components/Chatbot';
import { ToastContainer } from './components/Toast';

const AppContent = () => {
  const { currentUser } = useApp();

  if (!currentUser) {
    return <Login />;
  }

  return (
    <Layout>
      {currentUser.role === 'super_admin' && <SuperAdminDashboard />}
      {currentUser.role === 'club_admin' && <ClubAdminDashboard />}
      {currentUser.role === 'student' && <StudentDashboard />}
      <Chatbot />
    </Layout>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
      <ToastContainer />
    </AppProvider>
  );
}
