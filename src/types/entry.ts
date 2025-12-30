export type Entry = {
  id: string;
  moodId: string;
  reasons: string[];
  reflection: string;
  createdAt: number;
};

// Reason options for UI - aligned with backend mood_reasons table
export const REASON_OPTIONS = [
  { id: "work", label: "Work", emoji: "💼" },
  { id: "family", label: "Family", emoji: "👨‍👩‍👧" },
  { id: "health", label: "Health", emoji: "🏃" },
  { id: "weather", label: "Weather", emoji: "🌤️" },
  { id: "social", label: "Social", emoji: "👥" },
  { id: "exercise", label: "Exercise", emoji: "🏋️" },
  { id: "sleep", label: "Sleep", emoji: "😴" },
  { id: "food", label: "Food", emoji: "🍽️" },
  { id: "finance", label: "Finance", emoji: "💰" },
  { id: "relationship", label: "Relationship", emoji: "❤️" },
  { id: "achievement", label: "Achievement", emoji: "🏆" },
  { id: "travel", label: "Travel", emoji: "✈️" },
  { id: "hobby", label: "Hobby", emoji: "🎨" },
  { id: "music", label: "Music", emoji: "🎵" },
  { id: "nature", label: "Nature", emoji: "🌿" },
];
