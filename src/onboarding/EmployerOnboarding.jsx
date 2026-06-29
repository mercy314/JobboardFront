import AvatarUpload from '../components/AvatarUpload.jsx';
import InputField from '../components/InputField.jsx';
import ChipSelector from '../components/chipselector.jsx';
import { FiMapPin, FiGlobe, FiPhone, FiLinkedin } from 'react-icons/fi';

const INDUSTRIES = [
  'Fintech', 'E-commerce', 'Healthtech', 'Edtech',
  'Logistics', 'Media & Content', 'SaaS / Software', 'Consulting', 'Other',
];
const SIZES = ['1 – 10', '11 – 50', '51 – 200', '201 – 500', '500+'];
const ROLE_TYPES = [
  'Engineering', 'Design', 'Product', 'Marketing',
  'Finance', 'Customer support', 'Operations', 'Sales', 'Data',
];
const WORK_STYLES = ['Onsite', 'Remote', 'Hybrid', 'Contract'];

const field = 'flex flex-col gap-1';
const label = 'text-xs font-medium text-gray-500 uppercase tracking-wide';
const input = 'border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-purple-400 bg-white';

export const EmpStep1 = ({ form, setForm, errors }) => {
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className='flex flex-col gap-4'>
      <AvatarUpload
        initials={form.companyName?.[0]?.toUpperCase() || '?'}
        shape='square'
        onChange={(file) => setForm((f) => ({ ...f, logoUrl: file }))}
      />

      <div className={field}>
        <label className={label}>Company name</label>
        <input type='text' placeholder='e.g. Paystack, Flutterwave…'
          value={form.companyName} onChange={update('companyName')} className={input} />
        {errors.companyName && <p className='text-red-500 text-xs mt-1'>{errors.companyName}</p>}
      </div>

      <div className='grid grid-cols-2 gap-3'>
        <div className={field}>
          <label className={label}>Industry</label>
          <select value={form.industry} onChange={update('industry')} className={input}>
            <option value=''>Select…</option>
            {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
          </select>
        </div>
        <div className={field}>
          <label className={label}>Size</label>
          <select value={form.companySize} onChange={update('companySize')} className={input}>
            <option value=''>Select…</option>
            {SIZES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <InputField icon={FiMapPin} type='text' placeholder='e.g. Lagos, Nigeria'
        value={form.location} onChange={update('location')} error={errors.location} />

      <div className={field}>
        <label className={label}>Company description</label>
        <textarea rows={3} placeholder='What does your company do? Keep it clear and human.'
          value={form.companyDescription} onChange={update('companyDescription')}
          className={`${input} resize-none`} />
      </div>
    </div>
  );
};

export const EmpStep2 = ({ form, setForm, errors }) => {
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className='flex flex-col gap-5'>
      <InputField icon={FiGlobe} type='url' placeholder='https://yourcompany.com'
        value={form.website} onChange={update('website')} error={errors.website} />

      <InputField icon={FiPhone} type='tel' placeholder='+234 801 234 5678'
        value={form.phoneNumber} onChange={update('phoneNumber')} error={errors.phoneNumber} />

      <InputField icon={FiLinkedin} type='url' placeholder='https://linkedin.com/company/…'
        value={form.linkedin} onChange={update('linkedin')} error={errors.linkedin} />

      <div className={field}>
        <label className={label}>Roles you're hiring for</label>
        <ChipSelector options={ROLE_TYPES} selected={form.hiringFor}
          onChange={(hiringFor) => setForm((f) => ({ ...f, hiringFor }))} />
      </div>

      <div className={field}>
        <label className={label}>Work style offered</label>
        <ChipSelector options={WORK_STYLES} selected={form.workStyles}
          onChange={(workStyles) => setForm((f) => ({ ...f, workStyles }))} />
      </div>
    </div>
  );
};
