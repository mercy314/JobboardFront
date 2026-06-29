import Hero from '../components/Hero';
import HomeCards from '../components/HomeCards';
import DeveloperHero from '../components/DeveloperHero';
import EmployerHero from '../components/EmployerHero';
import JobListings from '../components/JobListings';
import ViewAllJobs from '../components/ViewAllJobs';

const HomePage = () => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  return (
    <>
      {!token && (
        <>
          <Hero />
          <HomeCards />
        </>
      )}

      {token && role === 'DEVELOPER' && <DeveloperHero />}
      {token && role === 'EMPLOYER' && <EmployerHero />}

      <JobListings isHome={true} />
      <ViewAllJobs />
    </>
  );
};

export default HomePage;
