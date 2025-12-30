// FILE: src/components/landing/ProgressSection.tsx
export const ProgressSection = () => {
  return (
    <section className="mt-8 px-6">
      <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-orange-100/30 relative overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-ink">Your progress</h3>
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-ink rounded-full"></div>
            <div className="w-1 h-1 bg-ink rounded-full"></div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="text-7xl font-serif font-bold tracking-tighter text-ink">89%</span>
          <p className="text-sm text-muted leading-tight font-medium">
            Of the weekly<br />plan completed
          </p>
        </div>

        {/* Dekorasi Grid Titik-titik */}
        <div className="mt-6 grid grid-cols-6 gap-2 w-max opacity-20">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className={`w-3 h-3 rounded-full ${i < 9 ? 'bg-teal-800' : 'bg-gray-300'}`}></div>
          ))}
        </div>
      </div>
    </section>
  );
};