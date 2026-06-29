import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  FiBriefcase,
  FiUsers,
  FiPlus,
  FiTrendingUp,
  FiCheckCircle,
  FiXCircle,
  FiClock,
} from 'react-icons/fi';

import Spinner from '../components/Spinner';
import { toast } from 'react-toastify';

const EmployerDashboard = ({ deleteJob }) => {
  const token = localStorage.getItem('token');

  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  const [loadingJobs, setLoadingJobs] = useState(true);
  const [loadingApps, setLoadingApps] = useState(true);

  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetchJobs();
    fetchApplications();
    fetchProfile();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE}/api/jobs/employer/mine`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      setJobs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingJobs(false);
    }
  };

  const fetchApplications = async () => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE}/api/applications/employer/mine`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      setApplications(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingApps(false);
    }
  };

  const fetchProfile = async () => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE}/api/employers/me`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) return;

      const data = await res.json();

      setProfile(data);
    } catch (err) {
      console.error(err);
    }
  };

  const totalJobs = jobs.length;
  const totalApplications = applications.length;
  const shortlisted = applications.filter((a) => a.status === 'SHORTLISTED').length;
  const hired = applications.filter((a) => a.status === 'HIRED').length;
  const rejected = applications.filter((a) => a.status === 'REJECTED').length;
  const underReview = applications.filter((a) => a.status === 'UNDERREVIEW').length;

  const applicantCountFor = (jobId) =>
    applications.filter((a) => a.job?.id === jobId).length;

  const recentApplicants = [...applications].reverse().slice(0, 4);

  const topJob = useMemo(() => {
    if (!jobs.length) return null;
    return jobs.reduce((best, current) =>
      applicantCountFor(current.id) > applicantCountFor(best.id) ? current : best
    );
  }, [jobs, applications]);

  const profileCompletion = useMemo(() => {
    if (!profile) return 0;
    const fields = [
      profile.companyName,
      profile.location,
      profile.website,
      profile.phoneNumber,
      profile.companyDescription,
      profile.logoUrl,
    ];
    return Math.round((fields.filter(Boolean).length / fields.length) * 100);
  }, [profile]);

  const handleDelete = (jobId) => {
    if (!window.confirm('Delete this job?')) return;
    deleteJob(jobId);
    setJobs((prev) => prev.filter((job) => job.id !== jobId));
    toast.success('Job deleted.');
  };

  if (loadingJobs || loadingApps) return <Spinner loading />;

  return (
    <section className='min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 p-8'>
      <div className='max-w-7xl mx-auto'>

        {/* ================= HERO ================= */}
        <div className='relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-700 text-white p-10 shadow-xl mb-8'>
          <div className='absolute -right-20 -top-20 w-72 h-72 rounded-full bg-white/10' />
          <div className='absolute -left-10 -bottom-10 w-48 h-48 rounded-full bg-white/5' />

          <div className='relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8'>
            <div>
              <p className='text-purple-200 text-sm uppercase tracking-widest'>
                Employer Dashboard
              </p>
              <h1 className='text-5xl font-extrabold mt-2'>Welcome Back 👋</h1>
              <p className='mt-4 text-purple-100 text-lg max-w-2xl'>
                Manage your recruitment, monitor applicants and grow your team from one beautiful dashboard.
              </p>
              <div className='flex gap-8 mt-8'>
                <div>
                  <p className='text-4xl font-bold'>{totalJobs}</p>
                  <p className='text-purple-200 text-sm'>Active Jobs</p>
                </div>
                <div>
                  <p className='text-4xl font-bold'>{totalApplications}</p>
                  <p className='text-purple-200 text-sm'>Applications</p>
                </div>
                <div>
                  <p className='text-4xl font-bold'>{hired}</p>
                  <p className='text-purple-200 text-sm'>Hired</p>
                </div>
              </div>
            </div>

            <div className='flex flex-col gap-4'>
              <Link
                to='/add-job'
                className='bg-white text-purple-700 hover:bg-purple-100 transition font-bold rounded-2xl px-8 py-4 flex items-center gap-3 shadow-lg'
              >
                <FiPlus size={20} />
                Post New Job
              </Link>

              <div className='bg-white/10 rounded-2xl p-5 backdrop-blur'>
                <p className='text-sm text-purple-200'>Company Profile</p>
                <h2 className='text-3xl font-bold mt-1'>{profileCompletion}%</h2>
                <div className='w-full h-3 rounded-full bg-white/20 mt-4 overflow-hidden'>
                  <div
                    className='h-full bg-green-400 rounded-full transition-all'
                    style={{ width: `${profileCompletion}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= STAT CARDS ================= */}
        <div className='grid gap-6 md:grid-cols-2 xl:grid-cols-3 mb-8'>
          {[
            { label: 'Active Jobs', value: totalJobs, bg: 'bg-purple-100', icon: <FiBriefcase className='text-purple-600' size={28} /> },
            { label: 'Applications', value: totalApplications, bg: 'bg-blue-100', icon: <FiUsers className='text-blue-600' size={28} /> },
            { label: 'Under Review', value: underReview, bg: 'bg-yellow-100', icon: <FiClock className='text-yellow-600' size={28} /> },
            { label: 'Shortlisted', value: shortlisted, bg: 'bg-green-100', icon: <FiTrendingUp className='text-green-600' size={28} /> },
            { label: 'Hired', value: hired, bg: 'bg-emerald-100', icon: <FiCheckCircle className='text-emerald-600' size={28} /> },
            { label: 'Rejected', value: rejected, bg: 'bg-red-100', icon: <FiXCircle className='text-red-600' size={28} /> },
          ].map(({ label, value, bg, icon }) => (
            <div key={label} className='bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition'>
              <div className='flex justify-between items-center'>
                <div>
                  <p className='text-gray-500'>{label}</p>
                  <h2 className='text-4xl font-bold mt-2'>{value}</h2>
                </div>
                <div className={`${bg} p-4 rounded-2xl`}>{icon}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ================= FUNNEL + QUICK ACTIONS ================= */}
        <div className='grid grid-cols-1 xl:grid-cols-3 gap-6 mb-10'>

          {/* Hiring Funnel */}
          <div className='xl:col-span-2 bg-white rounded-3xl shadow-lg p-8'>
            <div className='flex items-center justify-between mb-6'>
              <h2 className='text-2xl font-bold text-gray-800'>Hiring Funnel</h2>
              <span className='text-sm text-gray-400'>Live Statistics</span>
            </div>
            {[
              { label: 'Applications', value: totalApplications, color: 'bg-purple-500' },
              { label: 'Under Review', value: underReview, color: 'bg-yellow-400' },
              { label: 'Shortlisted', value: shortlisted, color: 'bg-green-500' },
              { label: 'Hired', value: hired, color: 'bg-blue-500' },
            ].map((item) => (
              <div key={item.label} className='mb-6'>
                <div className='flex justify-between text-sm mb-2'>
                  <span className='font-medium text-gray-700'>{item.label}</span>
                  <span className='font-bold'>{item.value}</span>
                </div>
                <div className='w-full h-3 bg-gray-100 rounded-full overflow-hidden'>
                  <div
                    className={`${item.color} h-full rounded-full transition-all duration-700`}
                    style={{ width: `${totalApplications ? (item.value / totalApplications) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className='bg-white rounded-3xl shadow-lg p-8'>
            <h2 className='text-2xl font-bold text-gray-800 mb-6'>Quick Actions</h2>
            <div className='space-y-4'>
              <Link to='/add-job' className='flex items-center justify-between bg-purple-600 hover:bg-purple-700 transition text-white rounded-2xl px-5 py-4'>
                <span className='font-semibold'>Post New Job</span>
                <FiPlus size={20} />
              </Link>
              <Link to='/dashboard/jobs' className='flex items-center justify-between bg-purple-50 hover:bg-purple-100 rounded-2xl px-5 py-4 transition'>
                <span className='font-medium'>Manage Jobs</span>
                <FiBriefcase />
              </Link>
              <Link to='/dashboard/applicants' className='flex items-center justify-between bg-green-50 hover:bg-green-100 rounded-2xl px-5 py-4 transition'>
                <span className='font-medium'>View Applicants</span>
                <FiUsers />
              </Link>
              <Link to='/profile' className='flex items-center justify-between bg-blue-50 hover:bg-blue-100 rounded-2xl px-5 py-4 transition'>
                <span className='font-medium'>Company Profile</span>
                <FiTrendingUp />
              </Link>
            </div>
          </div>

        </div>

        {/* ================= RECENT APPLICATIONS + INSIGHTS ================= */}
        <div className='grid grid-cols-1 xl:grid-cols-2 gap-6 mb-10'>

          {/* Recent Applications */}
          <div className='bg-white rounded-3xl shadow-lg p-8'>
            <div className='flex justify-between items-center mb-6'>
              <h2 className='text-2xl font-bold'>Recent Applications</h2>
              <Link to='/dashboard/applicants' className='text-purple-600 text-sm font-semibold'>
                View All
              </Link>
            </div>
            {recentApplicants.length === 0 ? (
              <div className='text-center py-12 text-gray-400'>No applications yet.</div>
            ) : (
              <div className='space-y-5'>
                {recentApplicants.map((app) => (
                  <div key={app.id} className='flex items-center justify-between'>
                    <div className='flex items-center gap-4'>
                      <div className='w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center font-bold text-purple-700'>
                        {app.fullName?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className='font-semibold'>{app.fullName}</h3>
                        <p className='text-sm text-gray-500'>{app.job?.title}</p>
                      </div>
                    </div>
                    <span className='text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full'>
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Hiring Insights */}
          <div className='bg-white rounded-3xl shadow-lg p-8'>
            <h2 className='text-2xl font-bold mb-6'>Hiring Insights</h2>
            {topJob ? (
              <>
                <div className='bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl text-white p-6 mb-6'>
                  <p className='text-purple-100 text-sm'>Top Performing Job</p>
                  <h3 className='text-3xl font-bold mt-2'>{topJob.title}</h3>
                  <p className='mt-3'>{applicantCountFor(topJob.id)} Applicants</p>
                </div>
                <div className='space-y-4'>
                  <div className='flex justify-between'>
                    <span className='text-gray-500'>Open Positions</span>
                    <span className='font-bold'>{totalJobs}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-500'>Total Applications</span>
                    <span className='font-bold'>{totalApplications}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-500'>Hiring Success</span>
                    <span className='font-bold text-green-600'>{hired}</span>
                  </div>
                </div>
              </>
            ) : (
              <div className='text-center py-16 text-gray-400'>
                Post your first job to start seeing hiring insights.
              </div>
            )}
          </div>

        </div>

        {/* ================= ACTIVE JOB LISTINGS ================= */}
        <div className='mb-10'>
          <div className='flex items-center justify-between mb-6'>
            <div>
              <h2 className='text-3xl font-bold text-gray-800'>Active Job Listings</h2>
              <p className='text-gray-500 mt-1'>Manage and monitor all your published opportunities.</p>
            </div>
            <Link to='/add-job' className='bg-purple-600 hover:bg-purple-700 text-white px-5 py-3 rounded-2xl font-semibold transition'>
              + New Job
            </Link>
          </div>

          {jobs.length === 0 ? (
            <div className='bg-white rounded-3xl shadow-lg p-16 text-center'>
              <FiBriefcase className='mx-auto text-gray-300 mb-5' size={60} />
              <h3 className='text-2xl font-bold mb-2'>No jobs posted yet</h3>
              <p className='text-gray-500 mb-8'>Create your first listing and start receiving applications.</p>
              <Link to='/add-job' className='bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl'>
                Post Your First Job
              </Link>
            </div>
          ) : (
            <div className='grid lg:grid-cols-2 gap-6'>
              {jobs.map((job) => (
                <div key={job.id} className='bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden'>
                  <div className='bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white'>
                    <div className='flex justify-between items-start'>
                      <div>
                        <h3 className='text-2xl font-bold'>{job.title}</h3>
                        <p className='text-purple-100 mt-1'>{job.location}</p>
                      </div>
                      <span className='bg-white/20 px-3 py-1 rounded-full text-sm'>{job.type}</span>
                    </div>
                  </div>
                  <div className='p-6'>
                    <div className='grid grid-cols-2 gap-5 mb-6'>
                      <div>
                        <p className='text-gray-400 text-sm'>Salary</p>
                        <h4 className='font-bold text-lg'>{job.salary}</h4>
                      </div>
                      <div>
                        <p className='text-gray-400 text-sm'>Applicants</p>
                        <h4 className='font-bold text-lg text-purple-600'>{applicantCountFor(job.id)}</h4>
                      </div>
                      <div>
                        <p className='text-gray-400 text-sm'>Status</p>
                        <span className='bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm'>Active</span>
                      </div>
                      <div>
                        <p className='text-gray-400 text-sm'>Job ID</p>
                        <h4 className='font-semibold'>#{job.id}</h4>
                      </div>
                    </div>
                    <div className='flex gap-3'>
                      <Link to={`/jobs/${job.id}`} className='flex-1 bg-gray-100 hover:bg-gray-200 rounded-xl py-3 text-center font-medium transition'>
                        View
                      </Link>
                      <Link to={`/edit-job/${job.id}`} className='flex-1 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-xl py-3 text-center font-medium transition'>
                        Edit
                      </Link>
                      <button onClick={() => handleDelete(job.id)} className='flex-1 bg-red-100 hover:bg-red-200 text-red-700 rounded-xl py-3 font-medium transition'>
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ================= BOTTOM CTA CARDS ================= */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
          <Link to='/add-job' className='bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-6 text-white shadow-lg hover:scale-[1.02] transition'>
            <FiPlus size={28} className='mb-4' />
            <h3 className='text-lg font-bold'>Post a New Job</h3>
            <p className='text-sm text-purple-100 mt-2'>
              Reach thousands of developers looking for their next opportunity.
            </p>
          </Link>
          <Link to='/dashboard/applicants' className='bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition'>
            <FiUsers size={26} className='text-green-500 mb-4' />
            <h3 className='font-bold text-gray-800'>Review Applicants</h3>
            <p className='text-sm text-gray-500 mt-2'>
              {applications.length} applications waiting to be reviewed.
            </p>
          </Link>
          <Link to='/profile' className='bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition'>
            <FiBriefcase size={26} className='text-purple-500 mb-4' />
            <h3 className='font-bold text-gray-800'>Company Profile</h3>
            <p className='text-sm text-gray-500 mt-2'>Keep your company information updated.</p>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default EmployerDashboard;