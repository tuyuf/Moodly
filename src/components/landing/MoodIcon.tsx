import { Mood } from "../../types/mood";

type Props = {
  mood: Mood;
  selected: boolean;
  onSelect: () => void;
};

export function MoodIcon({ mood, selected, onSelect }: Props) {
  return (
    <button
      onClick={onSelect}
      className={`
        relative
        w-14 h-14
        rounded-full
        flex items-center justify-center
        transition-all duration-200
        ${selected ? "scale-105 ring-2 ring-neutral-400" : "opacity-80"}
      `}
      style={{ backgroundColor: mood.color }}
    >
      <span className="text-white text-xl">{mood.symbol}</span>
    </button>
  );
}
