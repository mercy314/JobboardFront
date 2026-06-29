import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from '../components/Navbar';

const MainLayout = () => {
  const token = localStorage.getItem('token');

  if (!token) {
    return (
      <>
        <Navbar />
        <Outlet />
        <ToastContainer />
      </>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Navbar />

      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>

      <ToastContainer />
    </div>
  );
};

export default MainLayout;