import { useEntriesStore } from '../../store/useEntriesStore';
import MomentItem from './MomentItem';

export default function MomentList() {
  const entries = useEntriesStore((s) => s.entries);

  if (!entries.length) {
    return (
      <p className="text-gray-400 text-center mt-20">
        Moments will appear here when you reflect.
      </p>
    );
  }

  return (
    <div className="mt-12">
      {[...entries]
        .sort((a, b) => b.createdAt - a.createdAt)
        .map((entry) => (
          <MomentItem key={entry.id} entry={entry} />
        ))}
    </div>
  );
}
