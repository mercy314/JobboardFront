import { FaBriefcase } from 'react-icons/fa';

const AuthHeader = ({ isLogin }) => (
  <div className='flex flex-col items-center mb-8'>
    <div className='bg-purple-700 text-white rounded-full w-16 h-16 flex items-center justify-center mb-3'>
      <FaBriefcase size={28} />
    </div>
    <h1 className='text-2xl font-bold text-gray-800'>
      {isLogin ? 'Welcome back!' : 'Create account'}
    </h1>
    <p className='text-gray-500 text-sm mt-1'>
      {isLogin ? 'Sign in to continue to ReactJobs' : 'Join ReactJobs today'}
    </p>
  </div>
);

export default AuthHeader;
