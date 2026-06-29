import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/images/logo.png';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role'); // 'DEVELOPER' or 'EMPLOYER'
  const [isOpen, setIsOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setIsOpen(false);
    navigate('/');
  };

  const linkClass = ({ isActive }) =>
    isActive
      ? 'bg-black text-white hover:bg-gray-900 rounded-md px-3 py-2'
      : 'text-white hover:bg-gray-900 rounded-md px-3 py-2';

  // Mobile links get a block layout so they stack full-width
  const mobileLinkClass = ({ isActive }) =>
    isActive
      ? 'bg-black text-white hover:bg-gray-900 rounded-md px-3 py-2 block'
      : 'text-white hover:bg-gray-900 rounded-md px-3 py-2 block';

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className='bg-purple-800 border-b border-purple-500 sticky top-0 w-full'>
      <div className='mx-auto max-w-7xl px-2 sm:px-6 lg:px-8'>
        <div className='flex h-20 items-center justify-between'>

          {/* Logo */}
          <NavLink className='flex flex-shrink-0 items-center mr-4' to='/'>
            <p className='h-30 w-auto text-4xl' alt='React Jobs'> 🔎</p>
            <span className='hidden md:block text-white text-2xl font-bold ml-2'>
              find<span className='text-yellow-400 font-bolder  text-3xl'>A</span>job
            </span>
          </NavLink>

          {/* Desktop Links */}
          <div className='hidden md:block md:ml-auto'>
            <div className='flex items-center space-x-2'>
              <NavLink to='/' className={linkClass}>Home</NavLink>
              <NavLink to='/jobs' className={linkClass}>Jobs</NavLink>

              {!token && (
                <>
                  <NavLink to='/auth' className={linkClass}>Login</NavLink>
                  <NavLink to='/auth'
                    className='bg-white text-purple-700 hover:bg-gray-100 font-semibold rounded-md px-3 py-2 text-sm'>
                    Sign Up
                  </NavLink>
                </>
              )}

              {token && role === 'DEVELOPER' && (
                <NavLink to='/my-applications' className={linkClass}>
                  My Applications
                </NavLink>
              )}

              {token && role === 'DEVELOPER' && (
                <>
                  <NavLink to='/profile' className={linkClass}>Profile</NavLink>
                  <button onClick={logout}
                    className='text-white hover:bg-gray-900 rounded-md px-3 py-2'>
                    Logout
                  </button>
                </>
              )}

              {token && role === 'EMPLOYER' && (
                <>
                  <NavLink to='/dashboard' className={linkClass}>Dashboard</NavLink>
                  <NavLink to='/add-job' className={linkClass}>Post a Job</NavLink>
                  <NavLink to='/profile' className={linkClass}>Profile</NavLink>
                  <NavLink to='/applicants' className={linkClass}>Applicants</NavLink>
                  <button onClick={logout}
                    className='text-white hover:bg-gray-900 rounded-md px-3 py-2'>
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className='md:hidden'>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className='inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-gray-900 focus:outline-none'
              aria-controls='mobile-menu'
              aria-expanded={isOpen}
            >
              <span className='sr-only'>Open main menu</span>
              {isOpen ? <X className='h-6 w-6' /> : <Menu className='h-6 w-6' />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile menu panel */}
      {isOpen && (
        <div className='md:hidden' id='mobile-menu'>
          <div className='flex flex-col space-y-1 px-2 pb-3 pt-2'>
            <NavLink to='/' className={mobileLinkClass} onClick={closeMenu}>Home</NavLink>
            <NavLink to='/jobs' className={mobileLinkClass} onClick={closeMenu}>Jobs</NavLink>

            {!token && (
              <>
                <NavLink to='/auth' className={mobileLinkClass} onClick={closeMenu}>Login</NavLink>
                <NavLink to='/auth'
                  onClick={closeMenu}
                  className='bg-white text-purple-700 hover:bg-gray-100 font-semibold rounded-md px-3 py-2 text-sm block text-center'>
                  Sign Up
                </NavLink>
              </>
            )}

            {token && role === 'DEVELOPER' && (
              <NavLink to='/my-applications' className={mobileLinkClass} onClick={closeMenu}>
                My Applications
              </NavLink>
            )}

            {token && role === 'DEVELOPER' && (
              <>
                <NavLink to='/profile' className={mobileLinkClass} onClick={closeMenu}>Profile</NavLink>
                <button onClick={logout}
                  className='text-white hover:bg-gray-900 rounded-md px-3 py-2 text-left'>
                  Logout
                </button>
              </>
            )}

            {token && role === 'EMPLOYER' && (
              <>
                <NavLink to='/dashboard' className={mobileLinkClass} onClick={closeMenu}>Dashboard</NavLink>
                <NavLink to='/add-job' className={mobileLinkClass} onClick={closeMenu}>Post a Job</NavLink>
                <NavLink to='/profile' className={mobileLinkClass} onClick={closeMenu}>Profile</NavLink>
                <button onClick={logout}
                  className='text-white hover:bg-gray-900 rounded-md px-3 py-2 text-left'>
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
