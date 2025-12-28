import { moods } from "../../data/moods";
import { MoodIcon } from "./MoodIcon";
import { useMoodStore } from "../../store/useMoodStore";

export function MoodIconRow() {
  const selectedMoodId = useMoodStore((s) => s.selectedMoodId);
  const selectMood = useMoodStore((s) => s.selectMood);

  return (
    <div className="flex justify-between">
      {moods.map((mood) => (
        <MoodIcon
          key={mood.id}
          mood={mood}
          selected={selectedMoodId === mood.id}
          onSelect={() => selectMood(mood.id)}
        />
      ))}
    </div>
  );
}
