import { useMoodStore } from "../../store/useMoodStore";
import { useAutoGrowTextarea } from "../../hooks/useAutoGrowTextarea";

export function JournalPill() {
  const reflection = useMoodStore((s) => s.reflection);
  const setReflection = useMoodStore((s) => s.setReflection);

  const textareaRef = useAutoGrowTextarea(reflection);

  return (
    <textarea
      ref={textareaRef}
      value={reflection}
      onChange={(e) => setReflection(e.target.value)}
      placeholder="Your reflection..."
      rows={1}
      className="
        w-full
        rounded-full
        bg-neutral-100
        px-6
        py-4
        resize-none
        text-neutral-700
        placeholder:text-neutral-400
        focus:outline-none
      "
    />
  );
}
