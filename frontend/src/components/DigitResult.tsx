import type { DigitResultType } from '../types';
import { ConfidenceBar } from './ConfidenceBar';

interface Props { result: DigitResultType; onReset: () => void }

export const DigitResult = ({ result, onReset }: Props) => (
  <div className='bg-white rounded-xl border border-slate-200 p-6'>
    <div className='inline-flex items-center gap-2 bg-sky-50 border border-sky-200
         text-sky-700 text-sm font-medium px-3 py-1.5 rounded-full mb-6'>
      <span className='w-2 h-2 bg-sky-500 rounded-full' />
      Digit Recognized
    </div>

    {/* Big digit */}
    <div className='text-center mb-6'>
      <div className='text-9xl font-bold text-sky-500 leading-none mb-2'>
        {result.digit}
      </div>
      <p className='text-sm text-slate-400'>Predicted digit</p>
    </div>

    {/* Confidence */}
    <div className='mb-6'>
      <div className='flex justify-between items-center mb-2'>
        <span className='text-xs font-semibold text-slate-400 uppercase tracking-wider'>
          Confidence
        </span>
        <span className='text-lg font-bold text-sky-600'>{result.confidence}%</span>
      </div>
      <ConfidenceBar value={result.confidence} color='sky' />
    </div>

    {/* Top 3 */}
    <div className='bg-slate-50 rounded-lg p-4 mb-6'>
      <p className='text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3'>
        Top Predictions
      </p>
      <div className='space-y-2'>
        {result.top3.map((pred, i) => (
          <div key={pred.digit} className='flex items-center gap-3'>
            <span className={`w-7 h-7 rounded-full flex items-center justify-center
              text-xs font-bold flex-shrink-0 ${
                i === 0
                  ? 'bg-sky-500 text-white'
                  : 'bg-slate-200 text-slate-600'
              }`}>
              {pred.digit}
            </span>
            <div className='flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden'>
              <div className={`h-full rounded-full ${i === 0 ? 'bg-sky-500' : 'bg-slate-400'}`}
                style={{ width: `${pred.confidence}%` }} />
            </div>
            <span className={`text-sm min-w-[3rem] text-right font-medium ${
              i === 0 ? 'text-sky-600' : 'text-slate-500'
            }`}>{pred.confidence}%</span>
          </div>
        ))}
      </div>
    </div>

    <button onClick={onReset}
      className='w-full py-2.5 bg-sky-500 text-white rounded-lg font-medium text-sm
                 hover:bg-sky-600 transition-colors'>
      Draw Another Digit →
    </button>
    <p className='text-xs text-slate-400 text-center mt-3'>
      Custom CNN · 28×28 grayscale · ~98% accuracy
    </p>
  </div>
);
