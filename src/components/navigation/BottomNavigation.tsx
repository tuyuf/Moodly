// FILE: src/components/navigation/BottomNavigation.tsx
import { NavLink } from 'react-router-dom';

// Home Icon
const HomeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12l9-9 9 9" />
    <path d="M5 10v10a1 1 0 001 1h4v-7h4v7h4a1 1 0 001-1V10" />
  </svg>
);

// History/Moments Icon
const MomentsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

// Insights Icon
const InsightsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 20h16" />
    <path d="M4 20V10" />
    <path d="M9 20V6" />
    <path d="M14 20V10" />
    <path d="M19 20V4" />
  </svg>
);

// Settings Icon -> Profile Icon
const ProfileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const navItems = [
  { to: "/", icon: HomeIcon, label: "Today" },
  { to: "/moments", icon: MomentsIcon, label: "Moments" },
  { to: "/insights", icon: InsightsIcon, label: "Insights" },
  { to: "/profile", icon: ProfileIcon, label: "Profile" },
];

export default function BottomNavigation() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pointer-events-none">
      <div className="pointer-events-auto nav-pill px-3 py-2 flex justify-around items-center max-w-md mx-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `
              flex flex-col items-center gap-1 py-2 px-4 rounded-2xl transition-all duration-200
              ${isActive
                ? "bg-white/50 text-primary"
                : "text-muted hover:text-secondary"
              }
            `}
          >
            {({ isActive }) => (
              <>
                <div className={`transition-transform ${isActive ? "scale-110" : ""}`}>
                  <item.icon />
                </div>
                <span className="text-[10px] font-medium">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}