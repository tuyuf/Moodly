// FILE: src/pages/Moments.tsx
import { useState } from "react";
import PageLayout from "../components/layout/PageLayout";
import { EntryCard } from "../components/moments/EntryCard";
import { useEntriesStore } from "../store/useEntriesStore";

export default function Moments() {
  const { entries, deleteEntry } = useEntriesStore();
  const [searchQuery, setSearchQuery] = useState("");

  // Filter and sort entries
  const filteredEntries = entries
    .filter((e) => {
      if (!searchQuery) return true;
      const query = searchQuery.toLowerCase();
      return (
        e.reflection?.toLowerCase().includes(query) ||
        e.moodId?.toLowerCase().includes(query) ||
        e.reasons?.some((r) => r.toLowerCase().includes(query))
      );
    })
    .sort((a, b) => b.createdAt - a.createdAt);

  return (
    <PageLayout>
      <div className="px-5 py-8 flex flex-col gap-5">
        <header className="mb-2">
          <h1 className="font-serif-display text-2xl text-primary">Moments</h1>
          <p className="text-sm text-secondary mt-1">Your emotional journey</p>
        </header>

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search reflections..."
            className="glass-input w-full px-4 py-3 pl-10"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
        </div>

        {/* Entries list */}
        {filteredEntries.length === 0 ? (
          <div className="glass-panel p-8 text-center">
            <p className="text-muted">
              {searchQuery ? "No entries match your search." : "No moments yet. Start journaling!"}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredEntries.map((entry, i) => (
              <div key={entry.id} className={`animate-fade-in stagger-${Math.min(i + 1, 5)}`}>
                <EntryCard entry={entry} onDelete={deleteEntry} />
              </div>
            ))}
          </div>
        )}

        {/* Entry count */}
        {entries.length > 0 && (
          <p className="text-center text-sm text-muted py-4">
            {entries.length} {entries.length === 1 ? "moment" : "moments"} recorded
          </p>
        )}
      </div>
    </PageLayout>
  );
}
