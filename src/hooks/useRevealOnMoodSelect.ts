import { useEffect } from 'react';

export const useRevealOnMoodSelect = (selectedMoodId: string | null) => {
  useEffect(() => {
    if (selectedMoodId) {
      const timer = setTimeout(() => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [selectedMoodId]);
};