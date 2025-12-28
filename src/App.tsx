import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Today from './pages/Today';
import Calendar from './pages/Calendar';
import Moments from './pages/Moments';
import Profile from './pages/Profile';
import BottomNavigation from './components/navigation/BottomNavigation';

export default function App() {
  return (
    <BrowserRouter>
      <div className="pb-20">
        <Routes>
          <Route path="/" element={<Today />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/moments" element={<Moments />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
      <BottomNavigation />
    </BrowserRouter>
  );
}
