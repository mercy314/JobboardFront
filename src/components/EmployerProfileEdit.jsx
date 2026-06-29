import { useState } from 'react';

const INDUSTRIES = [
  'Fintech', 'E-commerce', 'Healthtech', 'Edtech',
  'Logistics', 'Media & Content', 'SaaS / Software', 'Consulting', 'Other',
];
const SIZES = ['1 – 10', '11 – 50', '51 – 200', '201 – 500', '500+'];

const inputClass = 'w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400';
const labelClass = 'text-xs font-medium text-gray-500 uppercase tracking-wide mb-1 block';

const EmployerProfileEdit = ({ profile, onClose, onSave }) => {
  const [form, setForm] = useState({
    companyName: profile.companyName || '',
    industry: profile.industry || '',
    companySize: profile.companySize || '',
    location: profile.location || '',
    companyDescription: profile.companyDescription || '',
    website: profile.website || '',
    phoneNumber: profile.phoneNumber || '',
    linkedin: profile.linkedIn || '',
  });
  const [saving, setSaving] = useState(false);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await onSave({
      ...form,
      hiringFor: profile.hiringFor || [],
      workStyles: profile.workStyles || [],
      logoUrl: profile.logoUrl || null,
    });
    setSaving(false);
  };

  return (
    <div className='fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4'>
      <div className='bg-white w-full max-w-lg rounded-2xl p-6 shadow-lg max-h-[90vh] overflow-y-auto'>
        <h2 className='text-lg font-bold mb-4 text-gray-800'>Edit company profile</h2>
        <form onSubmit={handleSubmit} className='flex flex-col gap-4'>

          <div>
            <label className={labelClass}>Company name</label>
            <input type='text' value={form.companyName} onChange={update('companyName')} className={inputClass} />
          </div>

          <div className='grid grid-cols-2 gap-3'>
            <div>
              <label className={labelClass}>Industry</label>
              <select value={form.industry} onChange={update('industry')} className={inputClass}>
                <option value=''>Select…</option>
                {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>Company size</label>
              <select value={form.companySize} onChange={update('companySize')} className={inputClass}>
                <option value=''>Select…</option>
                {SIZES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className={labelClass}>Location</label>
            <input type='text' value={form.location} onChange={update('location')} className={inputClass} />
          </div>

          <div>
            <label className={labelClass}>Company description</label>
            <textarea rows='3' value={form.companyDescription} onChange={update('companyDescription')} className={inputClass} />
          </div>

          <div>
            <label className={labelClass}>Website</label>
            <input type='url' value={form.website} onChange={update('website')} className={inputClass} placeholder='https://yourcompany.com' />
          </div>

          <div>
            <label className={labelClass}>Phone number</label>
            <input type='tel' value={form.phoneNumber} onChange={update('phoneNumber')} className={inputClass} />
          </div>

          <div>
            <label className={labelClass}>LinkedIn</label>
            <input type='url' value={form.linkedin} onChange={update('linkedin')} className={inputClass} placeholder='https://linkedin.com/company/...' />
          </div>

          <div className='flex justify-end gap-3 mt-2'>
            <button type='button' onClick={onClose}
              className='px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-100 text-sm'>
              Cancel
            </button>
            <button type='submit' disabled={saving}
              className='px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:opacity-60 text-sm'>
              {saving ? 'Saving…' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployerProfileEdit;
