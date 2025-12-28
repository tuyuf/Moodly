import PageLayout from '../components/layout/PageLayout';
import MonthGrid from '../components/calendar/MonthGrid';

export default function Calendar() {
  const now = new Date();
  const title = now.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });

  return (
    <PageLayout>
      <div className="text-center mb-12">
        <h1 className="text-2xl font-serif mb-3">{title}</h1>
        <p className="text-sm text-gray-400">
          A quiet map of how you’ve been.
        </p>
      </div>

      <MonthGrid />
    </PageLayout>
  );
}
