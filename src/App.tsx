import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Today from './pages/Today';
import Moments from './pages/Moments';
import Calendar from './pages/Calendar';
import Insights from './pages/Insights';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import BottomNavigation from './components/navigation/BottomNavigation';
import { useAuthStore } from './store/useAuthStore';

// Loading screen during auth check
function LoadingScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-paper via-white to-peach/20 flex items-center justify-center">
      <div className="text-center animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center shadow-lg">
          <span className="text-3xl">🌸</span>
        </div>
        <p className="text-secondary text-sm">Loading...</p>
      </div>
    </div>
  );
}

// Protected route wrapper - redirects to login if not authenticated
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isInitialized } = useAuthStore();

  // Show loading while checking auth
  if (!isInitialized) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

// App layout with conditional bottom nav
function AppLayout() {
  const location = useLocation();
  const { fetchMe, isInitialized } = useAuthStore();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  // Restore auth on app load
  useEffect(() => {
    if (!isInitialized) {
      fetchMe();
    }
  }, [fetchMe, isInitialized]);

  return (
    <>
      <div className={isAuthPage ? "" : "pb-28"}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<ProtectedRoute><Today /></ProtectedRoute>} />
          <Route path="/moments" element={<ProtectedRoute><Moments /></ProtectedRoute>} />
          <Route path="/calendar" element={<ProtectedRoute><Calendar /></ProtectedRoute>} />
          <Route path="/insights" element={<ProtectedRoute><Insights /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        </Routes>
      </div>
      {!isAuthPage && <BottomNavigation />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
