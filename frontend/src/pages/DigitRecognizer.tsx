import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DrawingCanvas }  from '../components/DrawingCanvas';
import { DigitResult }    from '../components/DigitResult';
import { classifyDigit }  from '../services/api';
import type { DigitResultType } from '../types';

export const DigitRecognizer = () => {
  const [result,    setResult]    = useState<DigitResultType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error,     setError]     = useState<string | null>(null);

  const handlePredict = async (blob: Blob) => {
    setError(null); setResult(null); setIsLoading(true);
    try   { setResult(await classifyDigit(blob)); }
    catch { setError('Classification failed. Draw a bolder, clearer digit.'); }
    finally { setIsLoading(false); }
  };

  const reset = () => { setResult(null); setError(null); };

  return (
    <div className='max-w-5xl mx-auto px-4 py-8'>
      <p className='text-sm text-slate-400 mb-6'>
        <Link to='/' className='hover:text-sky-500'>Home</Link> / Digit Recognizer
      </p>
      <div className='inline-flex items-center bg-white border border-slate-200
           rounded-lg p-1 gap-1 mb-6'>
        <Link to='/catdog' className='px-4 py-1.5 text-slate-400 rounded-md text-sm
             font-medium hover:bg-slate-50'>
          🐾 Cat vs Dog
        </Link>
        <span className='px-4 py-1.5 bg-sky-50 border border-sky-200 text-sky-600
             rounded-md text-sm font-medium'>
          ✏️ Digit Recognizer
        </span>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        <div className='bg-white rounded-xl border border-slate-200 p-6'>
          <div className='flex justify-between items-center mb-4'>
            <h2 className='font-medium text-slate-700 text-sm'>Draw a digit (0–9)</h2>
            {result && (
              <button onClick={reset}
                className='text-xs text-sky-500 font-medium hover:text-sky-700'>
                Clear result
              </button>
            )}
          </div>
          <DrawingCanvas onPredict={handlePredict} isLoading={isLoading} />
        </div>

        <div>
          {isLoading && (
            <div className='bg-white rounded-xl border border-slate-200 p-10 flex
                 flex-col items-center gap-3'>
              <div className='w-12 h-12 border-4 border-sky-100 border-t-sky-500
                   rounded-full animate-spin' />
              <p className='text-slate-400 text-sm'>Recognising digit…</p>
            </div>
          )}
          {result && !isLoading && <DigitResult result={result} onReset={reset} />}
          {error && (
            <div className='bg-red-50 border border-red-200 rounded-xl p-5 text-sm text-red-600'>
              {error}
            </div>
          )}
          {!isLoading && !result && !error && (
            <div className='bg-white rounded-xl border border-slate-200 p-8 text-center'>
              <div className='text-4xl mb-3'>✏️</div>
              <p className='text-slate-500 text-sm mb-4'>
                Draw a digit and press Classify Digit
              </p>
              <ul className='text-xs text-slate-400 text-left bg-slate-50
                   rounded-lg p-4 space-y-1'>
                <li>• Draw large and centred</li>
                <li>• Use bold, thick strokes</li>
                <li>• Press Clear to start over</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
