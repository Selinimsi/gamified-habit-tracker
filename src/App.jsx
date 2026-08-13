import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { HabitProvider, useHabits } from './context/HabitContext';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Onboarding from './pages/Onboarding';
import CreateHabit from './pages/CreateHabit';
import Statistics from './pages/Statistics';
import Profile from './pages/Profile';

const ProtectedRoute = ({ children }) => {
  const { hasOnboarded } = useHabits();
  if (!hasOnboarded) {
    return <Navigate to="/onboarding" replace />;
  }
  return children;
};

const Layout = ({ children }) => {
  const location = useLocation();
  const hideNav = location.pathname === '/onboarding';

  return (
    <div className="container">
      {children}
      {!hideNav && <BottomNav />}
    </div>
  );
};

const AppRoutes = () => {
  const { hasOnboarded } = useHabits();

  return (
    <Routes>
      <Route path="/onboarding" element={!hasOnboarded ? <Onboarding /> : <Navigate to="/" replace />} />
      <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
      <Route path="/create" element={<ProtectedRoute><CreateHabit /></ProtectedRoute>} />
      <Route path="/stats" element={<ProtectedRoute><Statistics /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
    </Routes>
  );
};

function App() {
  // Theme check
  useEffect(() => {
    const theme = localStorage.getItem('theme') || 'system';
    const applyTheme = (t) => {
      if (t === 'dark' || (t === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
    };
    applyTheme(theme);
  }, []);

  return (
    <HabitProvider>
      <BrowserRouter>
        <Layout>
          <AppRoutes />
        </Layout>
      </BrowserRouter>
    </HabitProvider>
  );
}

export default App;
