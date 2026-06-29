import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaBriefcase } from 'react-icons/fa';

import { DevStep1, DevStep2 } from '../onboarding/DeveloperOnboading';
import { EmpStep1, EmpStep2 } from '../onboarding/EmployerOnboarding';
import OnboardingDone from '../onboarding/OnboardingDone';
import { uploadToCloudinary } from '../utils/uploadTocloudinary';

// ── StepBar (local, only used here) ──────────────────────────────────
const StepBar = ({ total, current }) => (
  <div className='flex items-center gap-2 mb-6'>
    <div className='w-7 h-1 rounded-full bg-green-500' />
    {Array.from({ length: total }).map((_, i) => (
      <div key={i} className={`w-7 h-1 rounded-full transition-colors duration-300 ${
        i < current ? 'bg-green-500' : i === current ? 'bg-purple-500' : 'bg-gray-200'
      }`} />
    ))}
  </div>
);

// ── per-role config ──────────────────────────────────────────────────
const CONFIG = {
  developer: {
    steps: [DevStep1, DevStep2],
    headings: [
      { title: "Let's build your profile", sub: 'Help employers find the right you. Takes about 2 minutes.' },
      { title: "Just a little bit more and you're in ✨", sub: "Tell employers what you know and what you've done." },
    ],
    initialForm: {
      profilePictureFile: null, phoneNumber: '', location: '', bio: '',
      resumeFile: null, skills: [], education: '', institution: '', experience: '',
    },
  },
  employer: {
    steps: [EmpStep1, EmpStep2],
    headings: [
      { title: 'Tell us about your company', sub: 'This is what candidates see on your profile. Make it count.' },
      { title: 'Almost there — just a little more ✨', sub: "Help candidates understand what it's like to work with you." },
    ],
    initialForm: {
      logoUrl: null, companyName: '', industry: '', companySize: '', location: '',
      companyDescription: '', website: '', phoneNumber: '', linkedin: '', hiringFor: [], workStyles: [],
    },
  },
};

const OnboardingPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const role = state?.role || 'developer';
  const name = state?.name || '';

  const config = CONFIG[role] ?? CONFIG.developer;
  const totalSteps = config.steps.length;

  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState(config.initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const StepComponent = config.steps[step];
  const { title, sub } = config.headings[step];

  const validate = () => {
    const errs = {};
    if (role === 'employer' && step === 0 && !form.companyName?.trim()) {
      errs.companyName = 'Company name is required';
    }
    return errs;
  };

const handleNext = async () => {
  console.log(form);
  const errs = validate();
  if (Object.keys(errs).length > 0) {
    setErrors(errs);
    return;
  }
  setErrors({});

  if (step < totalSteps - 1) {
    setStep((s) => s + 1);
    return;
  }

  setLoading(true);

  try {
    const token = localStorage.getItem('token');
    if (!token) {
      setErrors({ general: 'You must be logged in to continue. Please log in again.' });
      return;
    }

    // ── Upload profile picture (non-blocking on failure) ──
    let profilePicture = '';
    if (form.profilePictureFile) {
      try {
        profilePicture = await uploadToCloudinary(form.profilePictureFile, 'image');
      } catch (err) {
        console.warn('Profile picture upload failed:', err);
        setErrors((prev) => ({
          ...prev,
          profilePicture: 'Photo upload failed — your profile was saved without it.',
        }));
      }
    }

    // ── Upload resume (non-blocking on failure) ──
    let resumeUrl = '';
    if (form.resumeFile) {
      try {
        resumeUrl = await uploadToCloudinary(form.resumeFile, 'raw');
      } catch (err) {
        console.warn('Resume upload failed:', err);
        setErrors((prev) => ({
          ...prev,
          resume: 'Resume upload failed — your profile was saved without it.',
        }));
      }
    }

    // ── Build payload (File objects replaced with URLs) ──
    const { profilePictureFile, resumeFile, ...rest } = form;
    const payload = {
      ...rest,
      ...(profilePicture && { profilePicture }),
      ...(resumeUrl && { resumeUrl }),
    };

    const base = import.meta.env.VITE_API_BASE;
    const endpoint = role === 'employer'
      ? `${base}/api/onboarding/employer`
      : `${base}/api/onboarding/developer`;
    console.log(form);
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setErrors({ general: data.message || `Something went wrong (${res.status}).` });
      return;
    }

    setDone(true);
  } catch (err) {
    console.error('Onboarding submit failed:', err);
    setErrors({ general: 'Network error. Please check your connection and try again.' });
  } finally {
    setLoading(false);
  }
};

  const handleSkip = () =>
    step < totalSteps - 1 ? setStep((s) => s + 1) : navigate('/home');

  return (
    <div className='min-h-screen bg-purple-50 flex items-center justify-center px-4 py-12'>
      <div className='bg-white rounded-2xl shadow-lg w-full max-w-md p-8'>

        <div className='flex items-center gap-2 mb-6'>
          <div className='bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center'>
            <FaBriefcase size={14} />
          </div>
          <span className='text-sm font-semibold text-gray-700'>ReactJobs</span>
        </div>

        {!done ? (
          <>
            <StepBar total={totalSteps} current={step} />

            <div className='mb-6'>
              <h2 className='text-xl font-bold text-gray-800'>{title}</h2>
              <p className='text-sm text-gray-500 mt-1'>{sub}</p>
            </div>

            {errors.general && (
              <div className='bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3 mb-4'>
                {errors.general}
              </div>
            )}

            <StepComponent form={form} setForm={setForm} errors={errors} />

            <div className='flex gap-3 mt-6'>
              {step > 0 ? (
                <button onClick={() => setStep((s) => s - 1)}
                  className='px-5 py-2.5 text-sm border border-gray-200 rounded-xl text-gray-500 hover:bg-gray-50 transition-colors'>
                  ← Back
                </button>
              ) : (
                <button onClick={handleSkip}
                  className='px-5 py-2.5 text-sm border border-gray-200 rounded-xl text-gray-500 hover:bg-gray-50 transition-colors'>
                  Skip for now
                </button>
              )}
              <button onClick={handleNext} disabled={loading}
                className='flex-1 bg-purple-500 hover:bg-purple-600 disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl transition-colors text-sm'>
                {loading ? 'Saving…' : step < totalSteps - 1 ? 'Continue →' : 'Finish setup'}
              </button>
            </div>
          </>
        ) : (
          <OnboardingDone role={role} name={name} />
        )}
      </div>
    </div>
  );
};

export default OnboardingPage;
