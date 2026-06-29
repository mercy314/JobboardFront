import { useState, useEffect } from 'react';
import JobListing from './JobListing';
import Spinner from './Spinner';

const JobListings = ({ isHome = false }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const role = localStorage.getItem('role');
  const employerId = localStorage.getItem('employerId'); // must be stored at login for employers

  useEffect(() => {
    const fetchJobs = async () => {
      

       const base = import.meta.env.VITE_API_BASE;
       const apiUrl = `${base}/api/jobs`
      try {
        const res = await fetch(apiUrl);
        const data = await res.json();

        let filtered = data;

        if (isHome) {
          if (role === 'EMPLOYER' && employerId) {
            // employers see only their own jobs on homepage
            filtered = data.filter(
              job => job.employer && String(job.employer.id) === String(employerId)
            );
          } else if (role === 'DEVELOPER') {
            // developers see jobs from all employers, limited to 3
            filtered = data.slice(0, 3);
          }
        }
        // if not home (jobs page), show all jobs regardless of role
        setJobs(filtered);
      } catch (error) {
        console.error('Error fetching jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [isHome, role, employerId]);

  return (
    <section className='bg-blue-50 px-4 py-10'>
      <div className='container-xl lg:container m-auto'>
        <h2 className='text-3xl font-bold text-purple-600 mb-6 text-center'>
          {isHome ? 'Recent Jobs' : 'Browse Jobs'}
        </h2>

        {loading ? (
          <Spinner loading={loading} />
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {jobs.map((job) => (
              <JobListing key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default JobListings;
