import { NavLink } from 'react-router-dom';

const base =
  'text-gray-400 text-2xl transition px-4 py-2';
const active = 'text-gray-800';

export default function BottomNavigation() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#FAF7F3] border-t border-gray-200">
      <div className="max-w-md mx-auto flex justify-around py-3">
        <NavLink to="/" className={({ isActive }) => `${base} ${isActive ? active : ''}`}>
          ⬤
        </NavLink>
        <NavLink to="/calendar" className={({ isActive }) => `${base} ${isActive ? active : ''}`}>
          ◯
        </NavLink>
        <NavLink to="/moments" className={({ isActive }) => `${base} ${isActive ? active : ''}`}>
          △
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => `${base} ${isActive ? active : ''}`}>
          □
        </NavLink>
      </div>
    </nav>
  );
}
