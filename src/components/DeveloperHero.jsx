import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const DeveloperHero = () => {
  const [name, setName] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${import.meta.env.VITE_API_BASE}/api/developers/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) return;
        const data = await res.json();
        setName(data.firstName || '');
      } catch {
        // fail silently, greeting just stays generic
      }
    };
    fetchProfile();
  }, []);

  return (
    <section className='bg-purple-700 py-14 mb-4'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center'>
        <h1 className='text-3xl font-extrabold text-white sm:text-4xl'>
          Welcome back{name ? `, ${name}` : ''} 👋
        </h1>
        <p className='my-3 text-lg text-purple-100 max-w-xl'>
          Here are some roles that match your skills and experience.
        </p>
        <Link
          to='/jobs'
          className='inline-flex items-center gap-2 bg-white text-purple-700 hover:bg-gray-100 font-semibold rounded-lg px-5 py-2.5 mt-2 text-sm transition-colors'
        >
          Browse all jobs <FiArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
};

export default DeveloperHero;
