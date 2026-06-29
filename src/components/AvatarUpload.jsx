import { useRef, useState } from 'react';
import { FiCamera } from 'react-icons/fi';

const AvatarUpload = ({ initials = '?', shape = 'circle', onChange }) => {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);

  const handleFile = (f) => {
    if (!f) return;
    const url = URL.createObjectURL(f);
    setPreview(url);
    onChange?.(f);
  };

  const radius = shape === 'circle' ? 'rounded-full' : 'rounded-xl';

  return (
    <div className='flex items-center gap-4'>
      <div
        className={`relative w-16 h-16 shrink-0 cursor-pointer ${radius} bg-purple-700 border-2 border-purple-700 flex items-center justify-center overflow-hidden`}
        onClick={() => inputRef.current.click()}
      >
        {preview ? (
          <img src={preview} alt='avatar' className='w-full h-full object-cover' />
        ) : (
          <span className='text-xl font-semibold text-purple-700'>{initials}</span>
        )}
        <div className={`absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity ${radius}`}>
          <FiCamera className='text-white' size={18} />
        </div>
        <input
          ref={inputRef}
          type='file'
          accept='image/*'
          className='hidden'
          onChange={(e) => handleFile(e.target.files[0])}
        />
      </div>
      <div>
        <p className='text-sm font-medium text-gray-700'>
          {shape === 'circle' ? 'Profile photo' : 'Company logo'}
        </p>
        <p className='text-xs text-gray-400 mt-0.5'>JPG or PNG · max 5 MB</p>
      </div>
    </div>
  );
};

export default AvatarUpload;
