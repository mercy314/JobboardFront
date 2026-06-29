import { FiUser, FiBriefcase } from 'react-icons/fi';

const ROLES = [
  { key: 'developer', label: 'Developer', Icon: FiUser },
  { key: 'employer', label: 'Employer', Icon: FiBriefcase },
];

const RoleToggle = ({ value, onChange }) => {
  return (
    <div className='flex rounded-lg border border-gray-200 overflow-hidden mb-6'>
      {ROLES.map(({ key, label, Icon }) => (
        <button
          key={key}
          type='button'
          onClick={() => onChange(key)}
          className={`flex-1 py-2 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
            value === key
              ? 'bg-purple-500 text-white'
              : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <Icon size={15} />
          {label}
        </button>
      ))}
    </div>
  );
};

export default RoleToggle;
