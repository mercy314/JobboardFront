
const ChipSelector = ({ options, selected, onChange }) => {
  const toggle = (value) => {
    onChange(
      selected.includes(value)
        ? selected.filter((s) => s !== value)
        : [...selected, value]
    );
  };

  return (
    <div className='flex flex-wrap gap-2'>
      {options.map((opt) => {
        const active = selected.includes(opt);
        return (
          <button
            key={opt}
            type='button'
            onClick={() => toggle(opt)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              active
                ? 'bg-purple-100 text-purple-700 border-purple-300'
                : 'bg-white text-gray-500 border-gray-200 hover:border-purple-200'
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
};

export default ChipSelector;
