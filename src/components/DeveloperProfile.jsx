import { useState, useEffect } from 'react';
import {
  FiMapPin,
  FiMail,
  FiPhone,
  FiEdit2,
  FiCode,
  FiFileText,
  FiAward,
  FiBookOpen,
  FiBriefcase,
} from 'react-icons/fi';

import Spinner from './Spinner';

const DeveloperProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Placeholder stats (replace with real backend values later)
  const stats = {
    applications: 0,
    shortlisted: 0,
    interviews: 0,
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${import.meta.env.VITE_API_BASE}/api/developers/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          const text = await res.text();
          console.error(`Profile fetch failed (${res.status}):`, text);
          setError(`Could not load profile (status ${res.status}).`);
          return;
        }

        const data = await res.json();
        setProfile(data);
      } catch (err) {
        console.error('Error fetching profile', err);
        setError('Network error while loading profile.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <Spinner loading={loading} />;
  if (error) return <p className='text-center mt-12 text-red-500'>{error}</p>;
  if (!profile)
    return (
      <p className='text-center mt-12 text-gray-500'>
        Could not load developer profile.
      </p>
    );

  return (
    <section className='bg-purple-50 min-h-screen py-10 px-6'>
      <div className='max-w-6xl mx-auto'>

        {/* ================= HEADER ================= */}

        <div className='rounded-3xl overflow-hidden shadow-xl bg-white mb-8'>

          {/* Banner */}
          <div className='h-40 bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600' />

          <div className='px-8 pb-8 relative'>

            {/* Floating Avatar */}
            <div className='absolute -top-16 left-8 w-32 h-32 rounded-3xl bg-white shadow-xl border-4 border-white overflow-hidden flex items-center justify-center'>
              {profile.profilePicture ? (
                <img
                  src={profile.profilePicture}
                  alt='Profile'
                  className='w-full h-full object-cover'
                />
              ) : (
                <span className='text-5xl font-bold text-purple-600'>
                  {profile.firstName?.charAt(0)}
                </span>
              )}
            </div>

            {/* Edit Button */}
            <div className='flex justify-end pt-6'>
              <button className='bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-xl flex items-center gap-2 transition'>
                <FiEdit2 />
                Edit Profile
              </button>
            </div>

            {/* Developer Info */}
            <div className='mt-6 md:ml-36'>
              <h1 className='text-4xl font-bold text-gray-900'>
                {profile.firstName} {profile.lastName}
              </h1>

              <div className='flex flex-wrap gap-3 mt-4'>
                {profile.degree && (
                  <span className='px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-semibold'>
                    {profile.degree}
                  </span>
                )}
                {profile.experience && (
                  <span className='px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold'>
                    {profile.experience}
                  </span>
                )}
                {profile.location && (
                  <span className='flex items-center gap-2 text-gray-500 text-sm'>
                    <FiMapPin />
                    {profile.location}
                  </span>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mt-8'>

              <div className='bg-purple-50 rounded-2xl p-5 border border-purple-100'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-sm text-gray-500'>Applications</p>
                    <h2 className='text-3xl font-bold mt-1'>{stats.applications}</h2>
                  </div>
                  <div className='w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center'>
                    <FiBriefcase size={22} />
                  </div>
                </div>
              </div>

              <div className='bg-blue-50 rounded-2xl p-5 border border-blue-100'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-sm text-gray-500'>Shortlisted</p>
                    <h2 className='text-3xl font-bold mt-1'>{stats.shortlisted}</h2>
                  </div>
                  <div className='w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center'>
                    <FiAward size={22} />
                  </div>
                </div>
              </div>

              <div className='bg-green-50 rounded-2xl p-5 border border-green-100'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-sm text-gray-500'>Interviews</p>
                    <h2 className='text-3xl font-bold mt-1'>{stats.interviews}</h2>
                  </div>
                  <div className='w-12 h-12 rounded-xl bg-green-600 text-white flex items-center justify-center'>
                    <FiFileText size={22} />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* ================= MAIN GRID ================= */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>

          {/* ================= LEFT COLUMN ================= */}
          <div className='lg:col-span-2 flex flex-col gap-6'>

            {/* About */}
            <div className='bg-white rounded-3xl shadow-lg p-8'>
              <h2 className='text-xl font-bold text-gray-800 mb-4'>About</h2>
              {profile.bio ? (
                <p className='text-gray-600 leading-8'>{profile.bio}</p>
              ) : (
                <p className='text-gray-400'>No bio has been added yet.</p>
              )}
            </div>

            {/* Skills */}
            <div className='bg-white rounded-3xl shadow-lg p-8'>
              <h2 className='text-xl font-bold text-gray-800 mb-5'>Skills</h2>
              {profile.skills?.length > 0 ? (
                <div className='flex flex-wrap gap-3'>
                  {profile.skills.map((skill) => (
                    <span
                      key={skill}
                      className='bg-purple-100 text-purple-700 font-semibold px-4 py-2 rounded-xl'
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <div className='border border-dashed border-gray-300 rounded-2xl p-8 text-center'>
                  <p className='text-gray-400'>No skills added yet.</p>
                </div>
              )}
            </div>

            {/* Résumé */}
            <div className='bg-white rounded-3xl shadow-lg p-8'>
              <h2 className='text-xl font-bold text-gray-800 mb-5'>Résumé</h2>
              {profile.resumeUrl ? (
                <a
                  href={profile.resumeUrl}
                  target='_blank'
                  rel='noreferrer'
                  className='inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-5 py-2.5 rounded-xl transition'
                >
                  <FiFileText />
                  View / Download CV
                </a>
              ) : (
                <div className='border border-dashed border-gray-300 rounded-2xl p-8 text-center'>
                  <p className='text-gray-400'>No résumé uploaded yet.</p>
                </div>
              )}
            </div>

          </div>

          {/* ================= RIGHT COLUMN ================= */}
          <div className='flex flex-col gap-6'>

            {/* Personal Details */}
            <div className='bg-white rounded-3xl shadow-lg p-8'>
              <h2 className='text-xl font-bold text-gray-800 mb-6'>Details</h2>
              <div className='space-y-5'>

                <div>
                  <p className='text-xs uppercase tracking-wide text-gray-400'>Education</p>
                  <p className='font-medium text-gray-700 mt-1'>
                    {profile.degree || 'Not provided'}
                  </p>
                  {profile.institution && (
                    <p className='text-sm text-gray-500 mt-0.5'>{profile.institution}</p>
                  )}
                </div>

                <div>
                  <p className='text-xs uppercase tracking-wide text-gray-400'>Experience</p>
                  <p className='font-medium text-gray-700 mt-1'>
                    {profile.experience || 'Not provided'}
                  </p>
                </div>

                <div>
                  <p className='text-xs uppercase tracking-wide text-gray-400'>Location</p>
                  <p className='font-medium text-gray-700 mt-1'>
                    {profile.location || 'Not provided'}
                  </p>
                </div>

              </div>
            </div>

            {/* Contact */}
            <div className='bg-white rounded-3xl shadow-lg p-8'>
              <h2 className='text-xl font-bold text-gray-800 mb-6'>Contact</h2>
              <div className='space-y-5'>

                {profile.email && (
                  <div className='flex items-start gap-3'>
                    <FiMail className='text-purple-500 mt-1' />
                    <div>
                      <p className='text-xs text-gray-400 uppercase'>Email</p>
                      <p className='text-gray-700'>{profile.email}</p>
                    </div>
                  </div>
                )}

                {profile.phoneNumber && (
                  <div className='flex items-start gap-3'>
                    <FiPhone className='text-purple-500 mt-1' />
                    <div>
                      <p className='text-xs text-gray-400 uppercase'>Phone</p>
                      <p className='text-gray-700'>{profile.phoneNumber}</p>
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Identity card */}
            <div className='bg-white rounded-3xl shadow-lg p-8'>
              <h2 className='text-xl font-bold text-gray-800 mb-6'>Developer</h2>
              <div className='flex items-center gap-4'>
                <div className='w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 text-2xl font-bold overflow-hidden shrink-0'>
                  {profile.profilePicture ? (
                    <img
                      src={profile.profilePicture}
                      alt='avatar'
                      className='w-full h-full object-cover'
                    />
                  ) : (
                    <>
                      {profile.firstName?.charAt(0)}
                      {profile.lastName?.charAt(0)}
                    </>
                  )}
                </div>
                <div>
                  <h3 className='text-lg font-semibold text-gray-800'>
                    {profile.firstName} {profile.lastName}
                  </h3>
                  <p className='text-sm text-gray-500'>Software Developer</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ================= BOTTOM CTA ================= */}
        <div className='mt-8 bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 rounded-3xl shadow-xl p-8 text-white'>
          <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6'>
            <div>
              <h2 className='text-2xl font-bold'>Ready to find your next role?</h2>
              <p className='text-purple-100 mt-2 max-w-xl'>
                Keep your profile up to date to stand out to employers. Developers
                with complete profiles are significantly more likely to be shortlisted.
              </p>
            </div>
            <button className='bg-white text-purple-700 font-semibold px-6 py-3 rounded-xl hover:bg-gray-100 transition whitespace-nowrap'>
              Browse Jobs
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default DeveloperProfile;