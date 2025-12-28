import React, { useEffect } from 'react';
import { PageLayout } from '../components/layout/PageLayout';
import { MomentList } from '../components/moments/MomentList';
import { useEntriesStore } from '../store/useEntriesStore';
import { seedEntries } from '../data/seed';

export const Moments: React.FC = () => {
  const entries = useEntriesStore((state) => state.entries);
  const addEntry = useEntriesStore((state) => state.addEntry);

  useEffect(() => {
    if (entries.length === 0) {
      seedEntries.forEach(entry => addEntry(entry));
    }
  }, []);

  return (
    <>
      <PageLayout>
        <div className="mb-6">
          <h1 className="text-3xl font-light text-gray-900">
            Moments
          </h1>
          <p className="text-sm text-gray-500 font-light mt-1">
            Your emotional timeline
          </p>
        </div>

        <MomentList />
      </PageLayout>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-around">
          <button className="flex items-center justify-center w-12 h-12 text-gray-400 transition-colors duration-200 hover:text-gray-600 focus:outline-none">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          </button>
          <button className="flex flex-col items-center justify-center w-16 h-16 rounded-3xl bg-gray-900 text-white transition-transform duration-200 active:scale-95 focus:outline-none">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" rx="1"/>
              <rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="14" y="14" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/>
            </svg>
          </button>
        </div>
      </div>
    </>
  );
};