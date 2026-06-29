import { useRef, useState } from 'react';
import { FiUploadCloud, FiFile, FiX } from 'react-icons/fi';

const UploadZone = ({ label, hint, accept = '.pdf,.docx', onChange }) => {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    onChange?.(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files[0]);
  };

  const clear = (e) => {
    e.stopPropagation();
    setFile(null);
    onChange?.(null);
    inputRef.current.value = '';
  };

  return (
    <div
      onClick={() => !file && inputRef.current.click()}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className={`border border-dashed rounded-xl px-4 py-5 text-center transition-colors ${
        file
          ? 'border-purple-300 bg-purple-50 cursor-default'
          : 'border-gray-200 bg-gray-50 hover:border-purple-300 cursor-pointer'
      }`}
    >
      <input
        ref={inputRef}
        type='file'
        accept={accept}
        className='hidden'
        onChange={(e) => handleFile(e.target.files[0])}
      />

      {file ? (
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2 text-sm text-purple-700'>
            <FiFile size={16} />
            <span className='font-medium truncate max-w-[220px]'>{file.name}</span>
          </div>
          <button
            type='button'
            onClick={clear}
            className='text-gray-400 hover:text-red-400 ml-2'
          >
            <FiX size={16} />
          </button>
        </div>
      ) : (
        <>
          <FiUploadCloud className='mx-auto mb-2 text-gray-400' size={24} />
          <p className='text-sm text-gray-600 font-medium'>{label || 'Click or drag to upload'}</p>
          <p className='text-xs text-gray-400 mt-1'>{hint || accept.toUpperCase() + ' · max 10 MB'}</p>
        </>
      )}
    </div>
  );
};

export default UploadZone;
