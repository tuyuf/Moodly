// FILE: src/components/layout/PageLayout.tsx
import React from "react";

export default function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="gradient-bg h-screen overflow-hidden flex justify-center">
      {/* Mobile container - scrollable within gradient */}
      <main className="w-full max-w-[430px] relative pb-32 h-full overflow-y-auto overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}