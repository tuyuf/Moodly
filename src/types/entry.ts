export type Entry = {
  id: string;
  moodId: string;
  reasons: string[];
  reflection: string;
  createdAt: number;
};

export const REASON_OPTIONS = [
  { id: "work", label: "Work", emoji: "💼" },
  { id: "family", label: "Family", emoji: "👨‍👩‍👧" },
  { id: "health", label: "Health", emoji: "🏃" },
  { id: "social", label: "Social", emoji: "👥" },
  { id: "money", label: "Money", emoji: "💰" },
  { id: "love", label: "Love", emoji: "❤️" },
  { id: "sleep", label: "Sleep", emoji: "😴" },
  { id: "weather", label: "Weather", emoji: "🌤️" },
  { id: "food", label: "Food", emoji: "🍽️" },
  { id: "exercise", label: "Exercise", emoji: "🏋️" },
  { id: "hobby", label: "Hobby", emoji: "🎨" },
  { id: "other", label: "Other", emoji: "✨" },
];
