import DatabaseTypesOverview from './components/DatabaseTypesOverview';
import QuickActions from './components/QuickActions';

export default function Home() {
  return (
    <div className="space-y-8">
      <DatabaseTypesOverview />
      <div>
        <h3 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
          Quick Actions
        </h3>
        <QuickActions onNavigate={(tab) => {
          window.location.href = `/${tab}`;
        }} />
      </div>
    </div>
  );
}
