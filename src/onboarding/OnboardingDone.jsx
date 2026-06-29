import { FiCheckCircle } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const OnboardingDone = ({ role, name }) => {
  const navigate = useNavigate();
  const isEmployer = role === 'employer';

  return (
    <div className='flex flex-col items-center justify-center gap-5 py-10 text-center'>
      <div className='w-16 h-16 rounded-full bg-green-100 flex items-center justify-center'>
        <FiCheckCircle className='text-green-600' size={32} />
      </div>

      <div>
        <h2 className='text-xl font-bold text-gray-800'>
          You're all set{name ? `, ${name.split(' ')[0]}` : ''}! 🎉
        </h2>
        <p className='text-sm text-gray-500 mt-2 max-w-xs mx-auto'>
          {isEmployer
            ? 'Your company profile is live. You can now post jobs and start receiving applications.'
            : 'Your profile is live. Employers can now find and reach out to you.'}
        </p>
      </div>

      <button
        onClick={() => navigate(isEmployer ? '/dashboard/post-job' : '/jobs')}
        className='bg-purple-500 hover:bg-purple-600 text-white font-semibold px-8 py-3 rounded-xl transition-colors'
      >
        {isEmployer ? 'Post your first job →' : 'Browse jobs →'}
      </button>

      <button
        onClick={() => navigate('/home')}
        className='text-sm text-gray-400 hover:text-gray-600'
      >
        Go to dashboard instead
      </button>
    </div>
  );
};

export default OnboardingDone;
