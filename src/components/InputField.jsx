const InputField = ({
  icon: Icon,
  rightIcon,
  onRightIconClick,
  error,
  ...props
}) => {
  return (
    <div className='mb-4'>
      <div
        className={`flex items-center border rounded-xl px-4 py-3 transition-colors ${
          error ? 'border-red-400 bg-red-50' : 'border-gray-200 focus-within:border-purple-400'
        }`}
      >
        {Icon && <Icon className='text-gray-400 mr-3 shrink-0' size={18} />}
        <input
          className='flex-1 outline-none text-gray-700 text-sm bg-transparent placeholder-gray-400'
          {...props}
        />
        {rightIcon && (
          <button
            type='button'
            onClick={onRightIconClick}
            className='text-gray-400 ml-2 hover:text-gray-600'
          >
            {rightIcon}
          </button>
        )}
      </div>
      {error && <p className='text-red-500 text-xs mt-1 ml-1'>{error}</p>}
    </div>
  );
};

export default InputField;
