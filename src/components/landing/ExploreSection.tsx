// FILE: src/components/landing/ExploreSection.tsx
const CARDS = [
  { title: "Diversity And Inclusion", color: "bg-[#f2e6e6]", icon: "🌸" }, // pastelRose 
  { title: "Arabic Mental Health", color: "bg-[#e7ede7]", icon: "🌿" },    // pastelSage 
  { title: "Defend Your Own", color: "bg-[#e7edf3]", icon: "🛡️" },       // pastelBlue 
];

export const ExploreSection = () => (
  <section className="mt-10 px-6 pb-10">
    <h3 className="font-bold text-lg text-ink mb-4">Explore</h3>
    <div className="flex flex-col gap-3">
      {CARDS.map((card) => (
        <div key={card.title} className={`${card.color} p-5 rounded-[2rem] flex justify-between items-center group cursor-pointer`}>
          <div className="flex items-center gap-4">
            <span className="text-2xl">{card.icon}</span>
            <span className="font-bold text-ink leading-tight w-32">{card.title}</span>
          </div>
          <div className="w-10 h-10 bg-black/5 rounded-full flex items-center justify-center group-hover:bg-black/10 transition-colors">
            ▶️
          </div>
        </div>
      ))}
    </div>
  </section>
);