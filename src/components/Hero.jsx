import { FiSearch } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Hero = ({
  title = 'Become an employed Dev',
  subtitle = 'Find the  job that fits your skill set',
}) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/jobs?search=${encodeURIComponent(query.trim())}`);
    } else {
      navigate('/jobs');
    }
  };

  return (
    <section className='bg-purple-700 py-20 mb-4'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center'>
        <div className='text-center'>
          <h1 className='text-4xl font-extrabold text-white sm:text-5xl md:text-6xl'>
            {title}
          </h1>
          <p className='my-4 text-xl text-white'>{subtitle}</p>
        </div>

        <form onSubmit={handleSearch} className='w-full max-w-2xl mt-6'>
          <div className='flex items-center bg-white rounded-xl shadow-lg overflow-hidden'>
            <FiSearch className='text-gray-400 ml-4 shrink-0' size={20} />
            <input
              type='text'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Search jobs or companies…'
              className='flex-1 px-4 py-4 text-gray-700 outline-none text-sm placeholder-gray-400'
            />
            <button
              type='submit'
              className='bg-purple-500 hover:bg-purple-600 text-white font-semibold px-6 py-4 text-sm transition-colors'
            >
              Search
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Hero;
