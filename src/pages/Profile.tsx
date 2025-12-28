// Profile page scaffold.
import SettingsList from "../components/profile/SettingsList";
import ThemeToggle from "../components/profile/ThemeToggle";

const Profile = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-ink">Profile</h1>
      <ThemeToggle />
      <SettingsList />
    </div>
  );
};

export default Profile;
