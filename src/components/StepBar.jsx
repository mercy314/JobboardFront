// steps: total number of steps (not counting the signup step)
// current: 0-indexed current step
const StepBar = ({ steps = 2, current = 0 }) => {
  // Step 0 = signup (always done by the time onboarding renders)
  const all = ['signup', ...Array(steps).keys().map((i) => i)];

  return (
    <div className='flex items-center gap-2 mb-6'>
      {/* Signup dot — always green */}
      <div className='w-7 h-1 rounded-full bg-green-500' />
      {Array.from({ length: steps }).map((_, i) => (
        <div
          key={i}
          className={`w-7 h-1 rounded-full transition-colors duration-300 ${
            i < current
              ? 'bg-green-500'
              : i === current
              ? 'bg-purple-500'
              : 'bg-gray-200'
          }`}
        />
      ))}
    </div>
  );
};

export default StepBar;
