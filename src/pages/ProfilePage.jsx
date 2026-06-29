import DeveloperProfile from '../components/DeveloperProfile';
import EmployerProfile from '../components/EmployerProfile';

const ProfilePage = () => {
  const role = localStorage.getItem('role');

  if (role === 'EMPLOYER') return <EmployerProfile />;
  return <DeveloperProfile />;
};

export default ProfilePage;
