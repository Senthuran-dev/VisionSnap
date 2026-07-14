import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

interface Props { onFile: (f: File) => void; isLoading: boolean }

export const UploadZone = ({ onFile, isLoading }: Props) => {
  const onDrop = useCallback((accepted: File[]) => {
    if (accepted[0]) onFile(accepted[0]);
  }, [onFile]);

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
    disabled: isLoading,
  });

  return (
    <div {...getRootProps()}
      className={`w-full border-2 border-dashed rounded-xl p-xl flex flex-col items-center justify-center min-h-[250px] sm:min-h-[400px] transition-colors cursor-pointer shadow-sm ${
        isDragActive
          ? 'border-primary bg-primary-fixed'
          : 'border-primary/40 bg-surface-container-lowest hover:bg-primary-fixed/20'
      } ${isLoading ? 'opacity-50 pointer-events-none' : ''}`}>
      <input {...getInputProps()} />
      <span className="material-symbols-outlined text-[48px] text-primary mb-md">cloud_upload</span>
      <h3 className="font-headline-md text-on-surface mb-xs text-center">
        {isDragActive ? 'Drop it here!' : 'Drag & Drop Image Here'}
      </h3>
      <p className="font-body-sm text-on-surface-variant mb-md text-center">Supports JPG, PNG, WebP (Max 10MB)</p>
      <div className="bg-primary text-on-primary px-lg py-sm rounded-lg font-label-md hover:bg-surface-tint transition-colors shadow-sm pointer-events-none">
        Browse Files
      </div>
      {fileRejections.length > 0 && (
        <div className="mt-md text-error font-body-sm text-center">
          {fileRejections[0].errors[0].message}
        </div>
      )}
    </div>
  );
};
