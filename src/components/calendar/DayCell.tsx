// Abstract mood dot colors matching the new palette
const MOOD_COLORS: Record<string, string> = {
  heavy: "#D4C5D9",
  low: "#B8C9D9",
  neutral: "#E5D5C5",
  warm: "#C5DBC5",
  good: "#F5E5B5",
};

type Props = {
  moodId?: string;
};

export default function DayCell({ moodId }: Props) {
  const color = moodId ? MOOD_COLORS[moodId] : null;

  return (
    <div className="w-10 h-10 flex items-center justify-center">
      {color ? (
        <div
          className="w-4 h-4 rounded-full transition-all"
          style={{ backgroundColor: color }}
        />
      ) : (
        <div className="w-1.5 h-1.5 rounded-full bg-muted/20" />
      )}
    </div>
  );
}
