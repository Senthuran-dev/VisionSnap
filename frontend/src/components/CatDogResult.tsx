import type { CatDogResultType } from '../types';
import { ConfidenceBar } from './ConfidenceBar';

interface Props { result: CatDogResultType; onReset: () => void }

export const CatDogResult = ({ result, onReset }: Props) => (
  <div className='bg-white rounded-xl border border-slate-200 p-6'>
    {/* Success badge */}
    <div className='inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200
         text-emerald-700 text-sm font-medium px-3 py-1.5 rounded-full mb-6'>
      <span className='w-2 h-2 bg-emerald-500 rounded-full' />
      Classification Complete
    </div>

    {/* Prediction */}
    <div className='text-center mb-6'>
      <div className='text-6xl mb-2'>{result.label === 'Cat' ? '🐱' : '🐶'}</div>
      <h2 className='text-4xl font-bold text-slate-900'>{result.label}</h2>
      <p className='text-sm text-slate-400 mt-1'>Predicted class</p>
    </div>

    {/* Confidence bar */}
    <div className='mb-6'>
      <div className='flex justify-between items-center mb-2'>
        <span className='text-xs font-semibold text-slate-400 uppercase tracking-wider'>
          Confidence Score
        </span>
        <span className='text-lg font-bold text-indigo-600'>{result.confidence}%</span>
      </div>
      <ConfidenceBar value={result.confidence} color='indigo' />
    </div>

    {/* Breakdown cards */}
    <div className='grid grid-cols-2 gap-3 mb-6'>
      <div className='bg-rose-50 border border-rose-100 rounded-lg p-3 text-center'>
        <div className='text-xl font-bold text-rose-600'>{result.probabilities.cat}%</div>
        <div className='text-xs text-rose-400 mt-0.5'>Cat 🐱</div>
      </div>
      <div className='bg-emerald-50 border border-emerald-100 rounded-lg p-3 text-center'>
        <div className='text-xl font-bold text-emerald-600'>{result.probabilities.dog}%</div>
        <div className='text-xs text-emerald-400 mt-0.5'>Dog 🐶</div>
      </div>
    </div>

    <button onClick={onReset}
      className='w-full py-2.5 bg-indigo-600 text-white rounded-lg font-medium text-sm
                 hover:bg-indigo-700 transition-colors'>
      Upload Another Image →
    </button>
    <p className='text-xs text-slate-400 text-center mt-3'>
      MobileNetV2 · 224×224 input · ~84% accuracy
    </p>
  </div>
);
