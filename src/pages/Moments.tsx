import PageLayout from '../components/layout/PageLayout';
import MomentList from '../components/moments/MomentList';

export default function Moments() {
  return (
    <PageLayout>
      <div className="text-center mb-12">
        <h1 className="text-2xl font-serif mb-3">Moments</h1>
        <p className="text-sm text-gray-400">
          Small reflections, held gently.
        </p>
      </div>

      <MomentList />
    </PageLayout>
  );
}
