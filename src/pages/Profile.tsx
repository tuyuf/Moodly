import PageLayout from '../components/layout/PageLayout';
import SettingsList from '../components/profile/SettingsList';

export default function Profile() {
  return (
    <PageLayout>
      <h1 className="text-2xl font-serif mb-12 text-center">
        Settings
      </h1>
      <SettingsList />
    </PageLayout>
  );
}
