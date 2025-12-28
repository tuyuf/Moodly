import { useEffect } from 'react';

export function useRevealOnMoodSelect(moodId: string | null) {
  useEffect(() => {
    if (!moodId) return;

    // A gentle nudge down the page after selection (mobile-friendly).
    // No jarring jumps.
    window.requestAnimationFrame(() => {
      window.scrollBy({ top: 220, behavior: 'smooth' });
    });
  }, [moodId]);
}
