import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiBriefcase, FiUsers, FiPlus, FiArrowRight } from 'react-icons/fi';

const EmployerHero = () => {
  const [stats, setStats] = useState({ jobs: 0, applicants: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${import.meta.env.VITE_API_BASE}/api/jobs/employer/mine`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) return;
        const data = await res.json();
        const totalApplicants = data.reduce((sum, j) => sum + (j.applicants?.length ?? 0), 0);
        setStats({ jobs: data.length, applicants: totalApplicants });
      } catch {
        // fail silently
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return (
    <section className='bg-purple-700 py-12 mb-4'>
      <div className='max-w-5xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row items-center justify-between gap-6'>

          <div className='flex items-center gap-6'>
            <div className='flex items-center gap-3'>
              <div className='bg-purple-100 text-purple-600 rounded-full p-2.5'>
                <FiBriefcase size={18} />
              </div>
              <div>
                <p className='text-xl font-bold text-gray-800'>{loading ? '—' : stats.jobs}</p>
                <p className='text-xs text-gray-500'>Active listings</p>
              </div>
            </div>
            <div className='flex items-center gap-3'>
              <div className='bg-green-100 text-green-600 rounded-full p-2.5'>
                <FiUsers size={18} />
              </div>
              <div>
                <p className='text-xl font-bold text-gray-800'>{loading ? '—' : stats.applicants}</p>
                <p className='text-xs text-gray-500'>Total applicants</p>
              </div>
            </div>
          </div>

          <div className='flex items-center gap-3'>
            <Link to='/dashboard'
              className='flex items-center gap-1.5 text-sm text-purple-600 hover:text-purple-700 font-medium border border-purple-200 px-4 py-2.5 rounded-lg transition-colors'>
              View dashboard <FiArrowRight size={14} />
            </Link>
            <Link to='/add-job'
              className='flex items-center gap-1.5 bg-purple-500 hover:bg-purple-600 text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors'>
              <FiPlus size={14} /> Post a job
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default EmployerHero;
