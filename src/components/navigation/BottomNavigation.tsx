// Bottom navigation scaffold for main tabs.
import { NavLink } from "react-router-dom";

const navItems = [
  {
    to: "/today",
    label: "Today",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 11.5L12 5l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    )
  },
  {
    to: "/calendar",
    label: "Calendar",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="4" y="6" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 4v4M16 4v4M4 10h16" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    )
  },
  {
    to: "/moments",
    label: "Moments",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M7 6h10M7 12h10M7 18h6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    )
  },
  {
    to: "/profile",
    label: "Profile",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M5 20c1.8-3 5-4.5 7-4.5s5.2 1.5 7 4.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    )
  }
];

const BottomNavigation = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-transparent">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            aria-label={item.label}
            className={({ isActive }) =>
              [
                "text-muted",
                isActive ? "text-ink scale-[1.05]" : "scale-100"
              ].join(" ")
            }
          >
            {item.icon}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNavigation;
