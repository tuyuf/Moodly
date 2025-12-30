export default function SettingsList() {
  const items = [
    { label: "Theme", icon: "◐" },
    { label: "Privacy", icon: "◯" },
    { label: "About Moodly", icon: "♡" },
  ];

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item.label}
          className="glass-panel px-5 py-4 flex items-center gap-4 text-ink/80 hover:text-ink transition-colors cursor-pointer"
        >
          <span className="text-lg opacity-50">{item.icon}</span>
          <span className="text-sm">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
