import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import JobsPage from './pages/JobsPage';
import NotFoundPage from './pages/NotFoundPage';
import JobPage, { jobLoader } from './pages/JobPage';
import AddJobPage from './pages/AddJobPage';
import EditJobPage from './pages/EditJobPage';
import AuthPage from './pages/AuthPage';
import OnboardingPage from './pages/OnboardingPage';
import JobApplyPage, { jobApplyLoader } from './pages/JobApplyPage';
import EmployerDashboard from './pages/EmployerDashboard';
import ProfilePage from './pages/ProfilePage';
import MyApplicationsPage from './pages/MyApplicationsPage';
import ApplicantsPage from './pages/ApplicantPage';

const App = () => {
  const addJob = async (newJob) => {
    const token = localStorage.getItem('token');
    await fetch(`${import.meta.env.VITE_API_BASE}/api/jobs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(newJob),
    });
  };

  const deleteJob = async (id) => {
    const token = localStorage.getItem('token');
    await fetch(`${import.meta.env.VITE_API_BASE}/api/jobs/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  };

  const updateJob = async (job) => {
    const token = localStorage.getItem('token');
    await fetch(`${import.meta.env.VITE_API_BASE}/api/jobs/${job.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(job),
    });
  };

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path='auth' element={<AuthPage />} />
        <Route path='onboarding' element={<OnboardingPage />} />
        <Route path='jobs' element={<JobsPage />} />
        <Route path='jobs/:id' element={<JobPage deleteJob={deleteJob} />} loader={jobLoader} />
        <Route path='jobs/:id/apply' element={<JobApplyPage />} loader={jobApplyLoader} />
        <Route path='add-job' element={<AddJobPage addJobSubmit={addJob} />} />
        <Route path='edit-job/:id' element={<EditJobPage updateJobSubmit={updateJob} />} loader={jobLoader} />
        <Route path='dashboard' element={<EmployerDashboard deleteJob={deleteJob} />} />
        <Route path='profile' element={<ProfilePage />} />
        <Route path='my-applications' element={<MyApplicationsPage />} />
        <Route path='*' element={<NotFoundPage />} />
        <Route path ='applicants' element={<ApplicantsPage />} />
      </Route>
    )
  );

  return <RouterProvider router={router} />;
};

export default App;