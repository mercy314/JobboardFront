import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser } from 'react-icons/fi';

import AuthHeader from '../components/AuthHeader';
import RoleToggle from '../components/RoleToggle';
import InputField from '../components/InputField';

const FREE_DOMAINS = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com'];

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  role: 'developer',
};

const AuthPage = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((err) => ({ ...err, [field]: '' }));
  };

  const validate = () => {
    const errs = {};

    if (!isLogin) {
      if (!form.firstName.trim()) errs.firstName = 'First name is required';
      if (!form.lastName.trim()) errs.lastName = 'Last name is required';
    }

    if (!form.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = 'Enter a valid email';
    } else if (!isLogin && form.role === 'employer') {
      const domain = form.email.split('@')[1];
      if (FREE_DOMAINS.includes(domain)) {
        errs.email = 'Employers must use an organisation email (e.g. @yourcompany.com)';
      }
    }

    if (!form.password) {
      errs.password = 'Password is required';
    } else if (!isLogin && form.password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
    }

    if (!isLogin && form.password !== form.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }

    return errs;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  const errs = validate();
  if (Object.keys(errs).length > 0) {
    setErrors(errs);
    return;
  }
  const base = import.meta.env.VITE_API_BASE;
  setLoading(true);
  try {
    const endpoint = isLogin
    
      ? `${base}/api/auth/login`
      : `${base}/api/auth/register`
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      setErrors({ general: data.message || 'Something went wrong. Try again.' });
      return;
    }

    // 🔑 Save both token and role
    if (data.token) localStorage.setItem('token', data.token);
    if (data.role) localStorage.setItem('role', data.role);

    if (!isLogin) {
      navigate('/onboarding', { state: { role: form.role, name: form.firstName } });
    } else {
      if (data.role === 'EMPLOYER') {
    navigate('/');
  } else {
    navigate('/');
  }
    }
  } catch {
    setErrors({ general: 'Network error. Please try again.' });
  } finally {
    setLoading(false);
  }
};



  const switchMode = () => {
    setIsLogin((v) => !v);
    setErrors({});
    setForm(INITIAL_FORM);
    setShowPassword(false);
    setShowConfirm(false);
  };

  return (
    <div className='min-h-screen bg-purple-50 flex items-center justify-center px-4 py-12'>
      <div className='bg-white rounded-2xl shadow-lg w-full max-w-md p-8'>
        <AuthHeader isLogin={isLogin} />

        {!isLogin && (
          <RoleToggle
            value={form.role}
            onChange={(role) => setForm((f) => ({ ...f, role }))}
          />
        )}

        {!isLogin && form.role === 'employer' && (
          <div className='bg-blue-50 border border-blue-200 text-blue-600 text-sm rounded-lg px-4 py-3 mb-4'>
            Please use your employer's official email address.
          </div>
        )}

        {errors.general && (
          <div className='bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3 mb-4'>
            {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {!isLogin && (
            <InputField
              icon={FiUser}
              type='text'
              placeholder='First name'
              value={form.firstName}
              onChange={update('firstName')}
              error={errors.firstName}
            />
          )}

          {!isLogin && (
            <InputField
              icon={FiUser}
              type='text'
              placeholder='Last name'
              value={form.lastName}
              onChange={update('lastName')}
              error={errors.lastName}
            />
          )}

          <InputField
            icon={FiMail}
            type='email'
            placeholder='Email address'
            value={form.email}
            onChange={update('email')}
            error={errors.email}
          />

          <InputField
            icon={FiLock}
            type={showPassword ? 'text' : 'password'}
            placeholder='Password'
            value={form.password}
            onChange={update('password')}
            error={errors.password}
            rightIcon={showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            onRightIconClick={() => setShowPassword((v) => !v)}
          />

          {!isLogin && (
            <InputField
              icon={FiLock}
              type={showConfirm ? 'text' : 'password'}
              placeholder='Confirm password'
              value={form.confirmPassword}
              onChange={update('confirmPassword')}
              error={errors.confirmPassword}
              rightIcon={showConfirm ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              onRightIconClick={() => setShowConfirm((v) => !v)}
            />
          )}

          {isLogin && (
            <div className='flex items-center justify-between mb-6 text-sm'>
              <label className='flex items-center gap-2 text-gray-500 cursor-pointer select-none'>
                <input type='checkbox' className='accent-purple-500' />
                Remember me
              </label>
              <button type='button' className='text-purple-500 hover:text-purple-600'>
                Forgot password?
              </button>
            </div>
          )}

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-purple-500 hover:bg-purple-600 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors mt-2'
          >
            {loading ? 'Please wait…' : isLogin ? 'Sign in' : 'Create account'}
          </button>
        </form>

        <p className='text-center text-sm text-gray-500 mt-6'>
          {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button
            onClick={switchMode}
            className='text-purple-500 hover:text-purple-600 font-medium'
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </p>

        <p className='text-center mt-4'>
          <Link to='/' className='text-sm text-gray-400 hover:text-gray-500'>
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
