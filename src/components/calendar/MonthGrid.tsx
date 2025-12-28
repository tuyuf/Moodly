import DayCell from './DayCell';
import { useEntriesStore } from '../../store/useEntriesStore';

function getDaysInThisMonth() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  return new Date(year, month + 1, 0).getDate();
}

export default function MonthGrid() {
  const entries = useEntriesStore((s) => s.entries);

  const byDay: Record<number, string> = {};
  entries.forEach((e) => {
    const d = new Date(e.createdAt);
    const now = new Date();
    if (d.getMonth() !== now.getMonth() || d.getFullYear() !== now.getFullYear())
      return;
    byDay[d.getDate()] = e.moodId;
  });

  const totalDays = getDaysInThisMonth();

  return (
    <div className="grid grid-cols-7 gap-y-4 gap-x-2 mt-12">
      {Array.from({ length: totalDays }).map((_, i) => (
        <DayCell key={i} moodId={byDay[i + 1]} />
      ))}
    </div>
  );
}
