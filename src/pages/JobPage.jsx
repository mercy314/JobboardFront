import { useParams, useLoaderData, useNavigate, Link } from 'react-router-dom';
import { FaArrowLeft, FaMapMarker } from 'react-icons/fa';
import { toast } from 'react-toastify';

const JobPage = ({ deleteJob }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const job = useLoaderData();

  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role')?.toUpperCase();

  // Decode employer id from JWT to check ownership
  const getTokenId = () => {
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.id;
    } catch { return null; }
  };

  const loggedInId = getTokenId();
  const isOwner = role === 'EMPLOYER' && job.employer?.id === loggedInId;

  const onDeleteClick = (jobId) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    deleteJob(jobId);
    toast.success('Job deleted successfully');
    navigate('/jobs');
  };

  return (
    <>
      <section>
        <div className='container m-auto py-6 px-6'>
          <Link to='/jobs' className='text-purple-500 hover:text-purple-600 flex items-center'>
            <FaArrowLeft className='mr-2' /> Back to Job Listings
          </Link>
        </div>
      </section>

      <section className='bg-purple-50'>
        <div className='container m-auto py-10 px-6'>
          <div className='grid grid-cols-1 md:grid-cols-70/30 w-full gap-6'>
            <main>
              <div className='bg-white p-6 rounded-lg shadow-md text-center md:text-left'>
                <div className='text-gray-500 mb-4'>{job.type}</div>
                <h1 className='text-3xl font-bold mb-4'>{job.title}</h1>
                <div className='text-gray-500 mb-4 flex align-middle justify-center md:justify-start'>
                  <FaMapMarker className='text-orange-700 mr-1' />
                  <p className='text-orange-700'>{job.location}</p>
                </div>
              </div>

              <div className='bg-white p-6 rounded-lg shadow-md mt-6'>
                <h3 className='text-purple-800 text-lg font-bold mb-6'>Job Description</h3>
                <p className='mb-4'>{job.description}</p>
                <h3 className='text-purple-800 text-lg font-bold mb-2'>Salary</h3>
                <p className='mb-4'>{job.salary} / Year</p>

                {/* Skills */}
                {job.skills?.length > 0 && (
                  <>
                    <h3 className='text-purple-800 text-lg font-bold mb-2 mt-4'>Required Skills</h3>
                    <div className='flex flex-wrap gap-2 mb-4'>
                      {job.skills.map((s) => (
                        <span key={s} className='bg-purple-100 text-purple-700 text-xs font-medium px-3 py-1 rounded-full'>{s}</span>
                      ))}
                    </div>
                  </>
                )}

                {/* Experience level */}
                {job.experienceLevel && (
                  <>
                    <h3 className='text-purple-800 text-lg font-bold mb-2'>Experience Required</h3>
                    <p className='mb-4'>{job.experienceLevel}</p>
                  </>
                )}
              </div>
            </main>

            <aside>
              {/* Company info */}
              <div className='bg-white p-6 rounded-lg shadow-md'>
                <h3 className='text-xl font-bold mb-6'>Company Info</h3>
                <h2 className='text-2xl'>{job.employer?.companyName}</h2>
                <p className='my-2 text-gray-600'>{job.employer?.companyDescription}</p>
                <hr className='my-4' />
                {job.employer?.email && (
                  <>
                    <h3 className='text-xl'>Contact Email:</h3>
                    <p className='my-2 bg-purple-100 p-2 font-bold'>{job.employer.email}</p>
                  </>
                )}
                {job.employer?.phoneNumber && (
                  <>
                    <h3 className='text-xl'>Contact Phone:</h3>
                    <p className='my-2 bg-purple-100 p-2 font-bold'>{job.employer.phoneNumber}</p>
                  </>
                )}
              </div>

              {/* Developer — apply button */}
              {role === 'DEVELOPER' && (
                <div className='bg-white p-6 rounded-lg shadow-md mt-6'>
                  <h3 className='text-xl font-bold mb-6'>Interested?</h3>
                  <Link to={`/jobs/${job.id}/apply`}
                    className='bg-purple-500 hover:bg-purple-600 text-white text-center font-bold py-2 px-4 rounded-full w-full mt-4 block'>
                    View requirements & apply
                  </Link>
                </div>
              )}

              {/* Employer — only show manage section if they own this job */}
              {isOwner && (
                <div className='bg-white p-6 rounded-lg shadow-md mt-6'>
                  <h3 className='text-xl font-bold mb-6'>Manage Job</h3>
                  <Link to={`/edit-job/${job.id}`}
                    className='bg-purple-500 hover:bg-purple-600 text-white text-center font-bold py-2 px-4 rounded-full w-full mt-4 block'>
                    Edit Job
                  </Link>
                  <button onClick={() => onDeleteClick(job.id)}
                    className='bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-full w-full mt-4 block'>
                    Delete Job
                  </button>
                </div>
              )}

              {/* Guest — prompt to log in */}
              {!token && (
                <div className='bg-white p-6 rounded-lg shadow-md mt-6'>
                  <h3 className='text-xl font-bold mb-3'>Interested in this role?</h3>
                  <p className='text-gray-500 text-sm mb-4'>Sign in or create a developer account to apply.</p>
                  <Link to='/auth'
                    className='bg-purple-500 hover:bg-purple-600 text-white text-center font-bold py-2 px-4 rounded-full w-full block'>
                    Sign in to apply
                  </Link>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};

const jobLoader = async ({ params }) => {
  const res = await fetch(`${import.meta.env.VITE_API_BASE}/api/jobs/${params.id}`);
  return res.json();
};

export { JobPage as default, jobLoader };