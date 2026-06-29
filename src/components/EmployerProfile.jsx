import { useState, useEffect } from 'react';
import {
  FiMapPin,
  FiMail,
  FiPhone,
  FiGlobe,
  FiEdit2,
  FiLinkedin,
  FiBriefcase,
  FiUsers,
  FiFileText,
} from 'react-icons/fi';

import Spinner from './Spinner';
import EmployerProfileEdit from './EmployerProfileEdit';

const EmployerProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  // Placeholder stats (replace with backend values later)
  const stats = {
    jobs: 0,
    applicants: 0,
    shortlisted: 0,
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');

        const res = await fetch(
          `${import.meta.env.VITE_API_BASE}/api/employers/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) throw new Error('Failed to fetch profile');

        const data = await res.json();
        setProfile(data);
      } catch (err) {
        console.error(err);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const saveProfile = async (form) => {
    try {
      const token = localStorage.getItem('token');

      const res = await fetch(
        `${import.meta.env.VITE_API_BASE}/api/employers/me`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(form),
        }
      );

      if (!res.ok) throw new Error('Failed to save profile');

      const data = await res.json();

      setProfile(data);
      setEditing(false);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <Spinner loading={loading} />;

  if (!profile)
    return (
      <p className='text-center mt-12 text-gray-500'>
        Could not load company profile.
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

            {/* Floating Logo */}

            <div className='absolute -top-16 left-8 w-32 h-32 rounded-3xl bg-white shadow-xl border-4 border-white overflow-hidden flex items-center justify-center'>

              {profile.logoUrl ? (
                <img
                  src={profile.logoUrl}
                  alt='Company Logo'
                  className='w-full h-full object-cover'
                />
              ) : (
                <span className='text-5xl font-bold text-purple-600'>
                  {profile.companyName?.charAt(0)}
                </span>
              )}

            </div>

            {/* Edit Button */}

            <div className='flex justify-end pt-6'>

              <button
                onClick={() => setEditing(true)}
                className='bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-xl flex items-center gap-2 transition'
              >
                <FiEdit2 />
                Edit Company Profile
              </button>

            </div>

            {/* Company Info */}

            <div className='mt-6 md:ml-36'>

              <h1 className='text-4xl font-bold text-gray-900'>
                {profile.companyName}
              </h1>

              <div className='flex flex-wrap gap-3 mt-4'>

                {profile.industry && (
                  <span className='px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-semibold'>
                    {profile.industry}
                  </span>
                )}

                {profile.companySize && (
                  <span className='px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold'>
                    {profile.companySize}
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

                    <p className='text-sm text-gray-500'>
                      Jobs Posted
                    </p>

                    <h2 className='text-3xl font-bold mt-1'>
                      {stats.jobs}
                    </h2>

                  </div>

                  <div className='w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center'>
                    <FiBriefcase size={22} />
                  </div>

                </div>

              </div>

              <div className='bg-blue-50 rounded-2xl p-5 border border-blue-100'>

                <div className='flex items-center justify-between'>

                  <div>

                    <p className='text-sm text-gray-500'>
                      Applications
                    </p>

                    <h2 className='text-3xl font-bold mt-1'>
                      {stats.applicants}
                    </h2>

                  </div>

                  <div className='w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center'>
                    <FiUsers size={22} />
                  </div>

                </div>

              </div>

              <div className='bg-green-50 rounded-2xl p-5 border border-green-100'>

                <div className='flex items-center justify-between'>

                  <div>

                    <p className='text-sm text-gray-500'>
                      Shortlisted
                    </p>

                    <h2 className='text-3xl font-bold mt-1'>
                      {stats.shortlisted}
                    </h2>

                  </div>

                  <div className='w-12 h-12 rounded-xl bg-green-600 text-white flex items-center justify-center'>
                    <FiFileText size={22} />
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Main Grid */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6"></div>
                {/* ================= LEFT COLUMN ================= */}

        <div className="lg:col-span-2 flex flex-col gap-6">

          {/* About */}

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <h2 className="text-xl font-bold text-gray-800 mb-4">
              About Company
            </h2>

            {profile.companyDescription ? (
              <p className="text-gray-600 leading-8">
                {profile.companyDescription}
              </p>
            ) : (
              <p className="text-gray-400">
                No company description has been added yet.
              </p>
            )}

          </div>

          {/* Hiring For */}

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <h2 className="text-xl font-bold text-gray-800 mb-5">
              Currently Hiring For
            </h2>

            {profile.hiringFor?.length > 0 ? (

              <div className="flex flex-wrap gap-3">

                {profile.hiringFor.map((role) => (

                  <span
                    key={role}
                    className="bg-purple-100 text-purple-700 font-semibold px-4 py-2 rounded-xl"
                  >
                    {role}
                  </span>

                ))}

              </div>

            ) : (

              <div className="border border-dashed border-gray-300 rounded-2xl p-8 text-center">

                <p className="text-gray-400">
                  No hiring roles added yet.
                </p>

              </div>

            )}

          </div>

          {/* Work Style */}

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <h2 className="text-xl font-bold text-gray-800 mb-5">
              Work Style
            </h2>

            {profile.workStyles?.length > 0 ? (

              <div className="flex flex-wrap gap-3">

                {profile.workStyles.map((style) => (

                  <span
                    key={style}
                    className="bg-green-100 text-green-700 font-semibold px-4 py-2 rounded-xl"
                  >
                    {style}
                  </span>

                ))}

              </div>

            ) : (

              <div className="border border-dashed border-gray-300 rounded-2xl p-8 text-center">

                <p className="text-gray-400">
                  No work styles selected.
                </p>

              </div>

            )}

          </div>

        </div>

        {/* ================= RIGHT COLUMN ================= */}

        <div className="flex flex-col gap-6">

          {/* Company Details */}

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Company Details
            </h2>

            <div className="space-y-5">

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-400">
                  Industry
                </p>

                <p className="font-medium text-gray-700 mt-1">
                  {profile.industry || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-400">
                  Company Size
                </p>

                <p className="font-medium text-gray-700 mt-1">
                  {profile.companySize || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-400">
                  Location
                </p>

                <p className="font-medium text-gray-700 mt-1">
                  {profile.location || "Not provided"}
                </p>
              </div>

            </div>

          </div>

          {/* Contact */}

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Contact
            </h2>

            <div className="space-y-5">

              {profile.email && (

                <div className="flex items-start gap-3">

                  <FiMail className="text-purple-500 mt-1" />

                  <div>

                    <p className="text-xs text-gray-400 uppercase">
                      Email
                    </p>

                    <p className="text-gray-700">
                      {profile.email}
                    </p>

                  </div>

                </div>

              )}

              {profile.phoneNumber && (

                <div className="flex items-start gap-3">

                  <FiPhone className="text-purple-500 mt-1" />

                  <div>

                    <p className="text-xs text-gray-400 uppercase">
                      Phone
                    </p>

                    <p className="text-gray-700">
                      {profile.phoneNumber}
                    </p>

                  </div>

                </div>

              )}

              {profile.website && (

                <div className="flex items-start gap-3">

                  <FiGlobe className="text-purple-500 mt-1" />

                  <div>

                    <p className="text-xs text-gray-400 uppercase">
                      Website
                    </p>

                    <a
                      href={profile.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-purple-600 hover:underline break-all"
                    >
                      {profile.website}
                    </a>

                  </div>

                </div>

              )}

              {profile.linkedIn && (

                <div className="flex items-start gap-3">

                  <FiLinkedin className="text-purple-500 mt-1" />

                  <div>

                    <p className="text-xs text-gray-400 uppercase">
                      LinkedIn
                    </p>

                    <a
                      href={profile.linkedIn}
                      target="_blank"
                      rel="noreferrer"
                      className="text-purple-600 hover:underline break-all"
                    >
                      View Company Profile
                    </a>

                  </div>

                </div>

              )}

            </div>

          </div>
                    {/* Contact Person */}

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Contact Person
            </h2>

            <div className="flex items-center gap-4">

              <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 text-2xl font-bold">

                {profile.firstName?.charAt(0)}
                {profile.lastName?.charAt(0)}

              </div>

              <div>

                <h3 className="text-lg font-semibold text-gray-800">
                  {profile.firstName} {profile.lastName}
                </h3>

                <p className="text-sm text-gray-500">
                  Company Administrator
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom CTA */}

      <div className="mt-8 bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 rounded-3xl shadow-xl p-8 text-white">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

          <div>

            <h2 className="text-2xl font-bold">
              Ready to find your next hire?
            </h2>

            <p className="text-purple-100 mt-2 max-w-xl">
              Keep your company profile updated to attract better developers.
              Companies with complete profiles usually receive more quality
              applications.
            </p>

          </div>

          <button
            className="bg-white text-purple-700 font-semibold px-6 py-3 rounded-xl hover:bg-gray-100 transition"
          >
            Post New Job
          </button>

        </div>

      </div>

      {/* Edit Modal */}

      {editing && (
        <EmployerProfileEdit
          profile={profile}
          onClose={() => setEditing(false)}
          onSave={saveProfile}
        />
      )}

    </section>
  );
};

export default EmployerProfile;