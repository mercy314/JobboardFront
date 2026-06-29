import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiMapPin, FiMail, FiPhone, FiPlus, FiX } from 'react-icons/fi';
import InputField from '../components/InputField';

const JOB_TYPES = ['Full-Time', 'Part-Time', 'Remote', 'Internship'];
const SALARIES = [
  'Under $50K', '$50K - $60K', '$60K - $70K', '$70K - $80K',
  '$80K - $90K', '$90K - $100K', '$100K - $125K', '$125K - $150K',
  '$150K - $175K', '$175K - $200K', 'Over $200K',
];
const EXPERIENCE_LEVELS = ['No experience', 'Entry level', '1 – 2 years', '3 – 5 years', '5+ years'];

const cls = {
  select: 'border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:border-purple-400',
  label: 'block text-gray-700 font-bold mb-2',
  textarea: 'border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:border-purple-400',
  section: 'text-2xl font-semibold mb-5 mt-8 text-gray-800 border-b pb-2',
};

const INITIAL = {
  title: '', type: 'Full-Time', location: '', description: '',
  salary: 'Under $50K', experienceLevel: 'Entry level',
  companyName: '', companyDescription: '', contactEmail: '', contactPhone: '',
  skills: [], responsibilities: [], qualifications: [], perks: [],
};

const BulletBuilder = ({ label, placeholder, items, onChange }) => {
  const [input, setInput] = useState('');
  const add = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    onChange([...items, trimmed]);
    setInput('');
  };
  const remove = (i) => onChange(items.filter((_, idx) => idx !== i));

  return (
    <div className='mb-4'>
      <label className='block text-gray-700 font-bold mb-2'>{label}</label>
      <div className='flex gap-2 mb-2'>
        <input type='text' value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), add())}
          placeholder={placeholder}
          className='border rounded flex-1 py-2 px-3 text-gray-700 focus:outline-none focus:border-purple-400 text-sm' />
        <button type='button' onClick={add}
          className='bg-purple-500 hover:bg-purple-600 text-white px-3 py-2 rounded flex items-center gap-1 text-sm'>
          <FiPlus size={14} /> Add
        </button>
      </div>
      {items.length > 0 && (
        <ul className='flex flex-col gap-1.5'>
          {items.map((item, i) => (
            <li key={i} className='flex items-start justify-between bg-purple-50 rounded px-3 py-2 text-sm text-gray-700'>
              <span>• {item}</span>
              <button type='button' onClick={() => remove(i)} className='text-gray-400 hover:text-red-400 ml-2 shrink-0'>
                <FiX size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const AddJobPage = ({ addJobSubmit }) => {
  const [form, setForm] = useState(INITIAL);
  const [skillInput, setSkillInput] = useState('');
  const navigate = useNavigate();

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  const updateList = (field) => (val) => setForm((f) => ({ ...f, [field]: val }));

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed || form.skills.includes(trimmed)) return;
    setForm((f) => ({ ...f, skills: [...f.skills, trimmed] }));
    setSkillInput('');
  };

  const submitForm = (e) => {
    e.preventDefault();
    addJobSubmit({
      title: form.title, type: form.type, location: form.location,
      description: form.description, salary: form.salary,
      requirements: {
        experienceLevel: form.experienceLevel,
        skills: form.skills,
        responsibilities: form.responsibilities,
        qualifications: form.qualifications,
        perks: form.perks,
      },
      company: {
        name: form.companyName, description: form.companyDescription,
        contactEmail: form.contactEmail, contactPhone: form.contactPhone,
      },
    });
    toast.success('Job added successfully');
    navigate('/jobs');
  };

  return (
    <section className='bg-purple-2000'>
      <div className='container m-auto max-w-2xl py-24'>
        <div className='bg-white px-6 py-8 mb-4 shadow-md rounded-md border m-4 md:m-0'>
          <form onSubmit={submitForm}>
            <h2 className='text-3xl text-center font-semibold mb-6'>Post a Job</h2>

            <div className='mb-4'>
              <label className={cls.label}>Job type</label>
              <select value={form.type} onChange={update('type')} className={cls.select} required>
                {JOB_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>

            <div className='mb-4'>
              <label className={cls.label}>Job title</label>
              <InputField type='text' placeholder='e.g. Senior React Developer'
                value={form.title} onChange={update('title')} />
            </div>

            <div className='mb-4'>
              <label className={cls.label}>Description</label>
              <textarea rows='4' placeholder='Give candidates a clear picture of the role…'
                value={form.description} onChange={update('description')} className={cls.textarea} />
            </div>

            <div className='mb-4'>
              <label className={cls.label}>Salary</label>
              <select value={form.salary} onChange={update('salary')} className={cls.select} required>
                {SALARIES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div className='mb-4'>
              <label className={cls.label}>Location</label>
              <InputField icon={FiMapPin} type='text' placeholder='e.g. Lagos, Nigeria'
                value={form.location} onChange={update('location')} />
            </div>

            <h3 className={cls.section}>Requirements</h3>

            <div className='mb-4'>
              <label className={cls.label}>Experience level</label>
              <select value={form.experienceLevel} onChange={update('experienceLevel')} className={cls.select}>
                {EXPERIENCE_LEVELS.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>

            <div className='mb-4'>
              <label className={cls.label}>Required skills</label>
              <div className='flex gap-2 mb-2'>
                <input type='text' value={skillInput} onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  placeholder='e.g. React, Node.js, Figma…'
                  className='border rounded flex-1 py-2 px-3 text-sm text-gray-700 focus:outline-none focus:border-purple-400' />
                <button type='button' onClick={addSkill}
                  className='bg-purple-500 hover:bg-purple-600 text-white px-3 py-2 rounded flex items-center gap-1 text-sm'>
                  <FiPlus size={14} /> Add
                </button>
              </div>
              {form.skills.length > 0 && (
                <div className='flex flex-wrap gap-2'>
                  {form.skills.map((skill) => (
                    <span key={skill} className='flex items-center gap-1 bg-purple-100 text-purple-700 text-xs font-medium px-3 py-1 rounded-full'>
                      {skill}
                      <button type='button' onClick={() => setForm((f) => ({ ...f, skills: f.skills.filter((s) => s !== skill) }))}
                        className='hover:text-red-400'><FiX size={12} /></button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <BulletBuilder label='Responsibilities' placeholder='e.g. Build and maintain React components'
              items={form.responsibilities} onChange={updateList('responsibilities')} />

            <BulletBuilder label='Qualifications' placeholder="e.g. Bachelor's degree in Computer Science"
              items={form.qualifications} onChange={updateList('qualifications')} />

            <BulletBuilder label='Perks & benefits' placeholder='e.g. Health insurance, Remote-friendly'
              items={form.perks} onChange={updateList('perks')} />

            <h3 className={cls.section}>Company info</h3>

            <div className='mb-4'>
              <label className={cls.label}>Company name</label>
              <InputField type='text' placeholder='Company name'
                value={form.companyName} onChange={update('companyName')} />
            </div>

            <div className='mb-4'>
              <label className={cls.label}>Company description</label>
              <textarea rows='3' placeholder='What does your company do?'
                value={form.companyDescription} onChange={update('companyDescription')} className={cls.textarea} />
            </div>

            <div className='mb-4'>
              <label className={cls.label}>Contact email</label>
              <InputField icon={FiMail} type='email' placeholder='Email address for applicants'
                value={form.contactEmail} onChange={update('contactEmail')} />
            </div>

            <div className='mb-4'>
              <label className={cls.label}>Contact phone</label>
              <InputField icon={FiPhone} type='tel' placeholder='Optional phone for applicants'
                value={form.contactPhone} onChange={update('contactPhone')} />
            </div>

            <button type='submit'
              className='bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline mt-2'>
              Post job
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AddJobPage;
