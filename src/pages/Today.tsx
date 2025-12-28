import React from 'react';
import { PageLayout } from '../components/layout/PageLayout';
import { HeroSection } from '../components/landing/HeroSection';
import { JournalPill } from '../components/landing/JournalPill';
import { MoodIconRow } from '../components/landing/MoodIconRow';
import { useMoodStore } from '../store/useMoodStore';
import { useRevealOnMoodSelect } from '../hooks/useRevealOnMoodSelect';

export const Today: React.FC = () => {
  const selectedMoodId = useMoodStore((state) => state.selectedMoodId);
  
  useRevealOnMoodSelect(selectedMoodId);

  return (
    <>
      <PageLayout>
        <HeroSection />
        
        <div className="mb-8">
          <JournalPill />
        </div>

        <div className="mb-8">
          <MoodIconRow />
        </div>

        <button className="text-sm text-muted hover:text-ink focus:outline-none">
          That’s enough for today
        </button>
      </PageLayout>
    </>
  );
};
