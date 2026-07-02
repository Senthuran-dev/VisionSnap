import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { UploadZone }    from '../components/UploadZone';
import { CatDogResult }  from '../components/CatDogResult';
import { classifyCatDog } from '../services/api';
import type { CatDogResultType } from '../types';

export const CatDogClassifier = () => {
  const [file,      setFile]      = useState<File | null>(null);
  const [preview,   setPreview]   = useState<string | null>(null);
  const [result,    setResult]    = useState<CatDogResultType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error,     setError]     = useState<string | null>(null);

  const run = useCallback(async (f: File) => {
    setError(null); setResult(null); setIsLoading(true);
    try   { setResult(await classifyCatDog(f)); }
    catch { setError('Classification failed. Try a different image.'); }
    finally { setIsLoading(false); }
  }, []);

  const handleFile = useCallback((f: File) => {
    setFile(f); setResult(null); setError(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(URL.createObjectURL(f));
    run(f);
  }, [preview, run]);

  const reset = () => {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null); setPreview(null); setResult(null); setError(null);
  };

  return (
    <div className='max-w-5xl mx-auto px-4 py-8'>
      <p className='text-sm text-slate-400 mb-6'>
        <Link to='/' className='hover:text-indigo-500'>Home</Link> / Cat vs Dog
      </p>
      {/* Mode tabs */}
      <div className='inline-flex items-center bg-white border border-slate-200
           rounded-lg p-1 gap-1 mb-6'>
        <span className='px-4 py-1.5 bg-indigo-50 border border-indigo-200
             text-indigo-600 rounded-md text-sm font-medium'>
          🐾 Cat vs Dog
        </span>
        <Link to='/digit' className='px-4 py-1.5 text-slate-400 rounded-md text-sm
             font-medium hover:bg-slate-50'>
          ✏️ Digit Recognizer
        </Link>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {/* Left */}
        <div>
          {preview ? (
            <div className='bg-white rounded-xl border border-slate-200 overflow-hidden'>
              <div className='relative'>
                <img src={preview} alt='Uploaded' className='w-full object-cover max-h-72' />
                {result && (
                  <span className='absolute top-3 right-3 bg-white text-emerald-600
                    text-xs font-medium px-2 py-1 rounded-full border border-emerald-200'>
                    ✓ Done
                  </span>
                )}
                {isLoading && (
                  <div className='absolute inset-0 bg-white/60 flex items-center justify-center'>
                    <div className='w-10 h-10 border-4 border-indigo-200 border-t-indigo-600
                      rounded-full animate-spin' />
                  </div>
                )}
              </div>
              <div className='p-4 border-t border-slate-100 flex justify-between'>
                <button onClick={reset} className='text-sm text-slate-400 hover:text-slate-600'>
                  ← Change image
                </button>
                {file && result && (
                  <button onClick={() => run(file)} disabled={isLoading}
                    className='text-sm text-indigo-500 font-medium hover:text-indigo-700'>
                    Classify again
                  </button>
                )}
              </div>
            </div>
          ) : (
            <UploadZone onFile={handleFile} isLoading={isLoading} />
          )}
        </div>

        {/* Right */}
        <div>
          {isLoading && !result && (
            <div className='bg-white rounded-xl border border-slate-200 p-10 flex
                 flex-col items-center gap-3'>
              <div className='w-12 h-12 border-4 border-indigo-100 border-t-indigo-500
                   rounded-full animate-spin' />
              <p className='text-slate-400 text-sm'>Analysing your image…</p>
            </div>
          )}
          {result && <CatDogResult result={result} onReset={reset} />}
          {error && (
            <div className='bg-red-50 border border-red-200 rounded-xl p-5 text-sm text-red-600'>
              {error}
            </div>
          )}
          {!isLoading && !result && !error && (
            <div className='bg-white rounded-xl border border-slate-200 p-10 text-center'>
              <div className='text-4xl mb-3'>🐾</div>
              <p className='text-slate-500 text-sm'>Upload a pet photo to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
