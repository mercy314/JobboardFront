import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiMapPin,
  FiClock,
  FiBriefcase,
  FiArrowRight,
  FiFileText,
} from 'react-icons/fi';

import Spinner from '../components/Spinner';

const STATUS_STYLES = {
  NEW: 'bg-yellow-100 text-yellow-800 border border-yellow-200',

  UNDERREVIEW:
    'bg-blue-100 text-blue-800 border border-blue-200',

  SHORTLISTED:
    'bg-green-100 text-green-800 border border-green-200',

  REJECTED:
    'bg-red-100 text-red-700 border border-red-200',

  HIRED:
    'bg-purple-100 text-purple-800 border border-purple-200',
};

const STATUS_LABELS = {
  NEW: 'New',
  UNDERREVIEW: 'Under Review',
  SHORTLISTED: 'Shortlisted',
  REJECTED: 'Rejected',
  HIRED: 'Hired',
};

const formatDate = (date) => {
  if (!date) return '';

  return new Date(date).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

const MyApplicationsPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem('token');

        const res = await fetch(
          `${import.meta.env.VITE_API_BASE}/api/applications/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) {
          throw new Error();
        }

        const data = await res.json();

        setApplications(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError('Could not load your applications.');
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  if (loading) {
    return <Spinner loading />;
  }

  if (error) {
    return (
      <section className="bg-purple-50 min-h-screen flex items-center justify-center">
        <p className="text-red-500">{error}</p>
      </section>
    );
  }

  return (
    <section className="bg-purple-50 min-h-screen py-10 px-4">

      <div className="container mx-auto max-w-5xl">

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-800">
            My Applications
          </h1>

          <p className="text-gray-500 mt-2">
            Track every role you've applied for and monitor your progress.
          </p>

        </div>
                {applications.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-md p-12 text-center">

            <div className="w-20 h-20 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-5">
              <FiFileText className="text-purple-500" size={36} />
            </div>

            <h2 className="text-xl font-semibold text-gray-800">
              No Applications Yet
            </h2>

            <p className="text-gray-500 mt-2 mb-6 max-w-md mx-auto">
              You haven't applied to any jobs yet. Start exploring opportunities
              and submit your first application.
            </p>

            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white font-medium px-6 py-3 rounded-xl transition"
            >
              Browse Jobs
              <FiArrowRight />
            </Link>

          </div>
        ) : (

          <div className="space-y-6">

            {applications.map((app) => (

              <div
                key={app.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6"
              >

                <div className="flex flex-col md:flex-row md:justify-between gap-5">

                  {/* Left */}

                  <div className="flex-1">

                    <div className="flex flex-wrap items-center gap-2 mb-3">

                      <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full">
                        {app.job?.type || "Job"}
                      </span>

                      {app.job?.location && (
                        <span className="flex items-center gap-1 text-sm text-gray-500">
                          <FiMapPin size={13} />
                          {app.job.location}
                        </span>
                      )}

                    </div>

                    <Link
                      to={`/jobs/${app.job?.id}`}
                      className="text-2xl font-bold text-gray-800 hover:text-purple-600 transition"
                    >
                      {app.job?.title}
                    </Link>

                    <p className="text-purple-600 font-medium mt-1">
                      {app.job?.employer?.companyName}
                    </p>

                    <div className="flex items-center gap-2 text-sm text-gray-400 mt-4">
                      <FiClock />
                      Applied on {formatDate(app.appliedAt)}
                    </div>

                    {app.coverNote && (
                      <div className="mt-5 bg-gray-50 rounded-xl p-4 border border-gray-100">

                        <p className="text-xs uppercase tracking-wide text-gray-400 mb-2">
                          Cover Note
                        </p>

                        <p className="text-sm text-gray-600 line-clamp-3">
                          {app.coverNote}
                        </p>

                      </div>
                    )}

                  </div>

                  {/* Right */}

                  <div className="flex flex-col justify-between items-end md:min-w-[170px]">

                    <span
                      className={`text-sm font-semibold px-4 py-2 rounded-full ${STATUS_STYLES[app.status] || STATUS_STYLES.NEW}`}
                    >
                      {STATUS_LABELS[app.status] || app.status}
                    </span>

                    <Link
                      to={`/jobs/${app.job?.id}`}
                      className="mt-6 inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium"
                    >
                      View Job
                      <FiArrowRight />
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
    </section>
  );
};

export default MyApplicationsPage;