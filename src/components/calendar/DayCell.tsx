import { moods } from '../../data/moods';

type Props = {
  moodId?: string;
};

export default function DayCell({ moodId }: Props) {
  const mood = moods.find((m) => m.id === moodId);

  return (
    <div className="w-10 h-10 flex items-center justify-center">
      {mood && (
        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: mood.color }}
        />
      )}
    </div>
  );
}
