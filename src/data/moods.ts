import type { Mood } from '../types/mood';

// Order: Heavy (sad) -> Low -> Neutral -> Warm -> Good (happiest on right)
export const moods: Mood[] = [
  { id: 'heavy', label: 'Heavy', color: '#D4C5D9', symbol: '︵' },
  { id: 'low', label: 'Low', color: '#B8C9D9', symbol: '︶' },
  { id: 'neutral', label: 'Neutral', color: '#E5D5C5', symbol: '─' },
  { id: 'warm', label: 'Warm', color: '#C5DBC5', symbol: '~' },
  { id: 'good', label: 'Good', color: '#F5E5B5', symbol: '︶' },
];
