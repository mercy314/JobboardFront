import { useState } from 'react';
import { useLoaderData, useNavigate, Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import { FiCheckCircle, FiCircle } from 'react-icons/fi';
import { toast } from 'react-toastify';
import InputField from '../components/InputField';
import UploadZone from '../components/UploadZone';

const JobApplyPage = () => {
  const job = useLoaderData();
  const navigate = useNavigate();
  const req = job.requirements ?? {
    skills: job.skills, responsibilities: job.responsibilities,
    qualifications: job.qualifications, perks: job.perks,
    experienceLevel: job.experienceLevel,
  };

  const allItems = [
    ...(req.qualifications ?? []),
    ...(req.skills?.map((s) => `Proficiency in ${s}`) ?? []),
    req.experienceLevel ? `Experience: ${req.experienceLevel}` : null,
  ].filter(Boolean);

  const [checked, setChecked] = useState({});
  const [form, setForm] = useState({ name: '', email: '', phone: '', coverNote: '', cv: null });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const toggle = (item) => setChecked((c) => ({ ...c, [item]: !c[item] }));
  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  const checkedCount = Object.values(checked).filter(Boolean).length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const token = localStorage.getItem('token');
    if (!token) {
      setError('You must be logged in as a developer to apply.');
      return;
    }

    setSubmitting(true);
    try {
      let cvUrl = null;

      // Step 1: upload the CV file to Cloudinary if one was selected
      if (form.cv) {
        const fileForm = new FormData();
        fileForm.append('file', form.cv);

        const uploadRes = await fetch(`${import.meta.env.VITE_API_BASE}/api/files/upload`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: fileForm,
        });

        if (!uploadRes.ok) {
          const data = await uploadRes.json().catch(() => ({}));
          setError(data.message || 'Failed to upload CV.');
          setSubmitting(false);
          return;
        }

        const uploadData = await uploadRes.json();
        cvUrl = uploadData.url;
      }

      // Step 2: submit the application with the real CV URL
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE}/api/jobs/${job.id}/apply`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            fullName: form.name,
            email: form.email,
            phone: form.phone,
            coverNote: form.coverNote,
            cvUrl,
          }),
        }
      );

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.message || `Something went wrong (${res.status}).`);
        return;
      }

      toast.success('Application submitted!');
      setSubmitted(true);
    } catch (err) {
      console.error('Apply failed:', err);
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className='min-h-screen bg-purple-50 flex items-center justify-center px-4'>
        <div className='bg-white rounded-2xl shadow-md p-10 max-w-md w-full text-center'>
          <FiCheckCircle className='mx-auto text-green-500 mb-4' size={48} />
          <h2 className='text-2xl font-bold text-gray-800 mb-2'>Application sent!</h2>
          <p className='text-gray-500 text-sm mb-6'>
            {job.employer?.companyName || job.company?.name} will reach out to you at{' '}
            <span className='font-medium'>{form.email}</span>.
          </p>
          <Link to='/jobs'
            className='bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-6 rounded-full transition-colors'>
            Browse more jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <section>
        <div className='container m-auto py-6 px-6'>
          <Link to={`/jobs/${job.id}`} className='text-purple-500 hover:text-purple-600 flex items-center'>
            <FaArrowLeft className='mr-2' /> Back to job
          </Link>
        </div>
      </section>

      <section className='bg-purple-50 pb-16'>
        <div className='container m-auto px-6 max-w-3xl'>

          <div className='bg-white rounded-xl shadow-md p-6 mb-6'>
            <p className='text-sm text-gray-400 mb-1'>{job.type} · {job.location}</p>
            <h1 className='text-3xl font-bold text-gray-800 mb-1'>{job.title}</h1>
            <p className='text-purple-500 font-medium'>{job.employer?.companyName || job.company?.name}</p>
          </div>

          <div className='bg-white rounded-xl shadow-md p-6 mb-6'>
            <div className='flex items-center justify-between mb-4'>
              <h2 className='text-xl font-bold text-gray-800'>Job requirements</h2>
              {allItems.length > 0 && (
                <span className='text-sm text-gray-400'>{checkedCount}/{allItems.length} met</span>
              )}
            </div>

            {req.experienceLevel && (
              <div className='mb-4'>
                <p className='text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1'>Experience</p>
                <p className='text-sm text-gray-700 bg-purple-50 px-3 py-2 rounded-lg inline-block'>{req.experienceLevel}</p>
              </div>
            )}

            {req.skills?.length > 0 && (
              <div className='mb-4'>
                <p className='text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2'>Required skills</p>
                <div className='flex flex-wrap gap-2'>
                  {req.skills.map((s) => (
                    <span key={s} className='bg-purple-100 text-purple-700 text-xs font-medium px-3 py-1 rounded-full'>{s}</span>
                  ))}
                </div>
              </div>
            )}

            {req.responsibilities?.length > 0 && (
              <div className='mb-4'>
                <p className='text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2'>Responsibilities</p>
                <ul className='flex flex-col gap-1.5'>
                  {req.responsibilities.map((r) => (
                    <li key={r} className='text-sm text-gray-700 flex gap-2'><span className='text-purple-400 mt-0.5'>•</span> {r}</li>
                  ))}
                </ul>
              </div>
            )}

            {req.qualifications?.length > 0 && (
              <div className='mb-4'>
                <p className='text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2'>Qualifications — tick what applies to you</p>
                <ul className='flex flex-col gap-2'>
                  {req.qualifications.map((q) => (
                    <li key={q} onClick={() => toggle(q)} className='flex items-start gap-3 cursor-pointer group'>
                      {checked[q]
                        ? <FiCheckCircle className='text-green-500 mt-0.5 shrink-0' size={18} />
                        : <FiCircle className='text-gray-300 group-hover:text-purple-300 mt-0.5 shrink-0' size={18} />}
                      <span className={`text-sm ${checked[q] ? 'text-gray-800 font-medium' : 'text-gray-500'}`}>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {req.perks?.length > 0 && (
              <div>
                <p className='text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2'>Perks & benefits</p>
                <div className='flex flex-wrap gap-2'>
                  {req.perks.map((p) => (
                    <span key={p} className='bg-green-50 text-green-700 text-xs font-medium px-3 py-1 rounded-full border border-green-100'>{p}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className='bg-white rounded-xl shadow-md p-6'>
            <h2 className='text-xl font-bold text-gray-800 mb-6'>Apply for this role</h2>

            {error && (
              <div className='bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3 mb-4'>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div>
                  <label className='block text-gray-700 font-bold mb-2 text-sm'>Full name</label>
                  <InputField type='text' placeholder='Mercy Okafor' value={form.name} onChange={update('name')} />
                </div>
                <div>
                  <label className='block text-gray-700 font-bold mb-2 text-sm'>Email</label>
                  <InputField type='email' placeholder='mercy@email.com' value={form.email} onChange={update('email')} />
                </div>
              </div>

              <div>
                <label className='block text-gray-700 font-bold mb-2 text-sm'>Phone <span className='font-normal text-gray-400'>(optional)</span></label>
                <InputField type='tel' placeholder='+234 801 234 5678' value={form.phone} onChange={update('phone')} />
              </div>

              <div>
                <label className='block text-gray-700 font-bold mb-2 text-sm'>Cover note <span className='font-normal text-gray-400'>(optional)</span></label>
                <textarea rows='4' placeholder='Tell them why you are a great fit…'
                  value={form.coverNote} onChange={update('coverNote')}
                  className='border rounded w-full py-2 px-3 text-gray-700 text-sm focus:outline-none focus:border-purple-400' />
              </div>

              <div>
                <label className='block text-gray-700 font-bold mb-2 text-sm'>CV / Résumé</label>
                <UploadZone label='Upload your CV' hint='PDF or DOCX · max 10 MB' accept='.pdf,.docx'
                  onChange={(file) => setForm((f) => ({ ...f, cv: file }))} />
              </div>

              <button type='submit' disabled={submitting}
                className='bg-purple-500 hover:bg-purple-600 disabled:opacity-60 text-white font-bold py-3 px-4 rounded-full w-full focus:outline-none focus:shadow-outline transition-colors mt-2'>
                {submitting ? 'Submitting…' : 'Submit application'}
              </button>
            </form>
          </div>

        </div>
      </section>
    </>
  );
};

export const jobApplyLoader = async ({ params }) => {
  const res = await fetch(`${import.meta.env.VITE_API_BASE}/api/jobs/${params.id}`);
  return res.json();
};

export default JobApplyPage;