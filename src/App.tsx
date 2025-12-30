import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Today from './pages/Today';
import Moments from './pages/Moments';
import Calendar from './pages/Calendar';
import Insights from './pages/Insights';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import BottomNavigation from './components/navigation/BottomNavigation';
import { useAuthStore } from './store/useAuthStore';

// Protected route wrapper - redirects to login if not authenticated
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

// App layout with conditional bottom nav
function AppLayout() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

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
