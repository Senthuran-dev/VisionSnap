import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

interface Props { onFile: (f: File) => void; isLoading: boolean }

export const UploadZone = ({ onFile, isLoading }: Props) => {
  const onDrop = useCallback((accepted: File[]) => {
    if (accepted[0]) onFile(accepted[0]);
  }, [onFile]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
    disabled: isLoading,
  });

  return (
    <div {...getRootProps()}
      className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-200 ${
        isDragActive
          ? 'border-indigo-500 bg-indigo-50'
          : 'border-slate-300 hover:border-indigo-400 hover:bg-slate-50'
      } ${isLoading ? 'opacity-50 pointer-events-none' : ''}`}>
      <input {...getInputProps()} />
      <div className='w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4'>
        <svg className='w-8 h-8 text-indigo-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5}
            d='M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5
               m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5' />
        </svg>
      </div>
      <p className='text-lg font-semibold text-slate-700 mb-1'>
        {isDragActive ? 'Drop it here!' : 'Drop your image here'}
      </p>
      <p className='text-sm text-slate-400 mb-5'>or click to browse files</p>
      <span className='px-3 py-1.5 bg-slate-100 text-slate-400 text-xs rounded-full'>
        JPG · PNG · WEBP · Max 10MB
      </span>
    </div>
  );
};
