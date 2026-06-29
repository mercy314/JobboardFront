import { NavLink, useNavigate } from 'react-router-dom';
import { FiHome, FiBriefcase, FiUser, FiLogOut, FiSettings, FiFileText } from 'react-icons/fi';

const DeveloperNav = () => {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.clear();
    navigate('/');
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      isActive ? 'bg-purple-600 text-white' : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'
    }`;

  return (
    <aside className="flex w-64 bg-white shadow-lg border-r border-gray-100 flex-col">
      <div className="p-6 border-b">
        <h1 className="text-xl font-bold">🔎 find<span className="text-yellow-400">A</span>job</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <NavLink to="/" className={linkClass}><FiHome /> Home</NavLink>
        <NavLink to="/jobs" className={linkClass}><FiBriefcase /> Browse Jobs</NavLink>
        <NavLink to="/my-applications" className={linkClass}><FiFileText /> My Applications</NavLink>
        <NavLink to="/profile" className={linkClass}><FiUser /> My Profile</NavLink>
        <NavLink to="/saved-jobs" className={linkClass}><FiBriefcase /> Saved Jobs</NavLink>
        <NavLink to="/settings" className={linkClass}><FiSettings /> Settings</NavLink>
      </nav>
      <div className="border-t p-4">
        <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-500 hover:bg-red-50">
          <FiLogOut /> Logout
        </button>
      </div>
    </aside>
  );
};

export default DeveloperNav;
