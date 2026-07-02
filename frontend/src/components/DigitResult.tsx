import type { DigitResultType } from '../types';
import { Link } from 'react-router-dom';

interface Props { result: DigitResultType; onReset: () => void }

export const DigitResult = ({ result, onReset }: Props) => {
  const sortedProbs = result.top3 || [];
  
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-lg shadow-sm flex flex-col h-full relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-container opacity-10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
      
      <div className="flex items-center gap-sm mb-xl relative z-10">
        <span className="bg-secondary-fixed text-on-secondary-fixed px-md py-xs rounded-full font-label-sm text-label-sm uppercase tracking-wider font-bold">Digit Recognized</span>
      </div>
      
      <div className="flex flex-col md:flex-row gap-xl items-center mb-xl relative z-10">
        {/* Main Prediction */}
        <div className="flex-shrink-0 flex flex-col items-center justify-center bg-surface-bright border border-outline-variant rounded-xl p-lg min-w-[160px] shadow-sm">
          <span className="font-display-lg text-[96px] leading-[96px] text-secondary font-black drop-shadow-sm">{result.digit}</span>
          <span className="font-label-sm text-label-sm text-on-surface-variant mt-sm uppercase tracking-widest">Prediction</span>
        </div>
        
        {/* Main Confidence Bar */}
        <div className="flex-grow w-full flex flex-col gap-sm justify-center">
          <div className="flex justify-between items-end mb-base">
            <span className="font-headline-md text-headline-md text-on-surface">Confidence Score</span>
            <span className="font-headline-md text-headline-md text-[#10B981] font-bold">{result.confidence}%</span>
          </div>
          <div className="w-full bg-surface-variant h-2 rounded-full overflow-hidden">
            <div className="bg-[#10B981] h-full rounded-full transition-all" style={{ width: `${result.confidence}%` }}></div>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Custom CNN Model Evaluation</p>
        </div>
      </div>
      
      {/* Breakdown section */}
      <div className="mt-auto relative z-10">
        <h3 className="font-label-md text-label-md text-on-surface-variant mb-md uppercase tracking-wider border-b border-outline-variant pb-xs">Top Predictions Breakdown</h3>
        <div className="flex flex-col gap-md mb-xl">
          {sortedProbs.map((prob, idx) => (
            <div key={prob.digit} className={`flex items-center gap-md ${idx === 0 ? '' : idx === 1 ? 'opacity-70' : 'opacity-50'}`}>
              <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center font-label-md text-label-md font-bold text-on-surface">{prob.digit}</div>
              <div className="flex-grow bg-surface-variant h-1.5 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${idx === 0 ? 'bg-secondary' : 'bg-primary opacity-50'}`} style={{ width: `${prob.confidence}%` }}></div>
              </div>
              <div className="w-12 text-right font-label-sm text-label-sm text-on-surface-variant">{prob.confidence}%</div>
            </div>
          ))}
        </div>
        
        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-md mt-lg border-t border-outline-variant pt-lg">
          <Link to="/catdog" className="text-secondary font-label-sm text-label-sm hover:underline flex items-center gap-xs transition-colors group">
            <span className="material-symbols-outlined text-[16px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
            Switch to Cat vs Dog
          </Link>
          <button onClick={onReset} className="w-full sm:w-auto bg-primary text-on-primary px-xl py-sm rounded-lg font-label-md text-label-md hover:bg-surface-tint transition-colors shadow-sm active:scale-[0.98] flex items-center justify-center gap-xs">
            Draw another digit
            <span className="material-symbols-outlined text-[18px]">draw</span>
          </button>
        </div>
      </div>
    </div>
  );
};
