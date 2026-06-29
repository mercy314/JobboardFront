import AvatarUpload from '../components/AvatarUpload';
import InputField from '../components/InputField';
import UploadZone from '../components/UploadZone';
import ChipSelector from '../components/chipselector';
import { FiPhone, FiMapPin } from 'react-icons/fi';

const SKILLS = [
  'Flutter', 'Java', 'Spring Boot', 'React', 'Python',
  'Node.js', 'TypeScript', 'Figma', 'SQL', 'Firebase',
  'Docker', 'Django', 'Kotlin', 'Swift', 'GraphQL',
];

const EDUCATION_OPTIONS = [
  "Bachelor's degree (in progress)",
  "Bachelor's degree",
  "Master's degree",
  'OND / HND',
  'Bootcamp / Self-taught',
];

const EXPERIENCE_OPTIONS = [
  'No experience yet (student / entry level)',
  'Less than 1 year',
  '1 – 2 years',
  '3 – 5 years',
  '5+ years',
];

const field = 'flex flex-col gap-1';
const label = 'text-xs font-medium text-gray-500 uppercase tracking-wide';
const input = 'border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-purple-400 bg-white';

export const DevStep1 = ({ form, setForm, errors }) => {
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className='flex flex-col gap-4'>
      <AvatarUpload
  initials={form.name?.[0]?.toUpperCase() || '?'}
  shape='circle'
  onChange={(file) =>
    setForm((f) => ({
      ...f,
      profilePictureFile: file,
    }))
  }
/>

      <div className='grid grid-cols-2 gap-3'>
        <InputField icon={FiPhone} type='tel' placeholder='+234 801 234 5678'
          value={form.phoneNumber} onChange={update('phoneNumber')} error={errors.phoneNumber} />
        <InputField icon={FiMapPin} type='text' placeholder='Lagos, Nigeria'
          value={form.location} onChange={update('location')} error={errors.location} />
      </div>

      <div className={field}>
        <label className={label}>Short bio</label>
        <textarea rows={3} placeholder='e.g. Final-year CS student at UNILAG...'
          value={form.bio} onChange={update('bio')}
          className={`${input} resize-none`} />
      </div>

      <div className={field}>
        <label className={label}>Résumé</label>
       <UploadZone
         label='Click or drag to upload your résumé'
         hint='PDF or DOCX · max 10 MB'
          accept='.pdf,.docx'
         onChange={(file) =>
          setForm((f) => ({ ...f,
           resumeFile: file,
         }))
      }
        />
      </div>
    </div>
  );
};

export const DevStep2 = ({ form, setForm, errors }) => {
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className='flex flex-col gap-5'>
      <div className={field}>
        <label className={label}>Skills — tap to select</label>
        <ChipSelector options={SKILLS} selected={form.skills}
          onChange={(skills) => setForm((f) => ({ ...f, skills }))} />
        {errors.skills && <p className='text-red-500 text-xs mt-1'>{errors.skills}</p>}
      </div>

      <div className={field}>
        <label className={label}>Highest education</label>
        <select value={form.education} onChange={update('education')} className={input}>
          <option value=''>Select…</option>
          {EDUCATION_OPTIONS.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>

      <div className={field}>
        <label className={label}>School / institution</label>
        <input type='text' placeholder='e.g. University of Lagos'
          value={form.institution} onChange={update('institution')} className={input} />
      </div>

      <div className={field}>
        <label className={label}>Years of experience</label>
        <select value={form.experience} onChange={update('experience')} className={input}>
          <option value=''>Select…</option>
          {EXPERIENCE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
    </div>
  );
};
