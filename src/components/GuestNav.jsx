import { NavLink } from 'react-router-dom';

const GuestNav = () => {
  const linkClass =
    'px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-purple-50 hover:text-purple-600';

  return (
    <nav className="bg-white shadow px-4 py-3 flex justify-between items-center">
      <h1 className="text-lg font-bold">🔎 find<span className="text-yellow-400">A</span>job</h1>
      <div className="flex gap-4">
        <NavLink to="/" className={linkClass}>Home</NavLink>
        <NavLink to="/jobs" className={linkClass}>Jobs</NavLink>
        <NavLink to="/auth" className={linkClass}>Login</NavLink>
        <NavLink to="/auth" className="bg-purple-600 text-white px-3 py-2 rounded-md text-sm font-semibold">
          Sign Up
        </NavLink>
      </div>
    </nav>
  );
};

export default GuestNav;
