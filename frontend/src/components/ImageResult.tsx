import type { ImageResultType } from '../types';
import { Link } from 'react-router-dom';
import { ConfidenceBar } from './ConfidenceBar';

interface Props { result: ImageResultType; onReset: () => void }

export const ImageResult = ({ result, onReset }: Props) => {
  const sortedProbs = result.top3 || [];
  
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-lg shadow-sm flex flex-col h-full relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container opacity-10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
      
      <div className="flex items-center gap-sm mb-xl relative z-10">
        <span className="bg-primary-fixed text-on-primary-fixed px-md py-xs rounded-full font-label-sm text-label-sm uppercase tracking-wider font-bold">Image Classified</span>
      </div>
      
      <div className="flex flex-col md:flex-row gap-xl items-center mb-xl relative z-10">
        {/* Main Prediction */}
        <div className="flex-shrink-0 flex flex-col items-center justify-center bg-surface-bright border border-outline-variant rounded-xl p-lg min-w-[200px] shadow-sm">
          <span className="font-display-sm text-[32px] leading-tight text-primary font-black drop-shadow-sm text-center capitalize">{result.label}</span>
          <span className="font-label-sm text-label-sm text-on-surface-variant mt-sm uppercase tracking-widest">Top Prediction</span>
        </div>
        
        {/* Main Confidence Bar */}
        <div className="flex-grow w-full flex flex-col gap-sm justify-center">
          <div className="flex justify-between items-end mb-base">
            <span className="font-headline-md text-headline-md text-on-surface">Confidence Score</span>
            <span className="font-headline-md text-headline-md text-primary font-bold">{result.confidence}%</span>
          </div>
          <ConfidenceBar value={result.confidence} fillClass="bg-gradient-to-r from-primary to-secondary" heightClass="h-2" />
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">MobileNetV2 ImageNet Evaluation</p>
        </div>
      </div>
      
      {/* Breakdown section */}
      <div className="mt-auto relative z-10">
        <h3 className="font-label-md text-label-md text-on-surface-variant mb-md uppercase tracking-wider border-b border-outline-variant pb-xs">Top 3 Predictions</h3>
        <div className="flex flex-col gap-md mb-xl">
          {sortedProbs.map((prob, idx) => (
            <div key={prob.label} className={`flex items-center gap-md ${idx === 0 ? '' : idx === 1 ? 'opacity-70' : 'opacity-50'}`}>
              <div className="w-32 flex-shrink-0 font-label-md text-label-md font-bold text-on-surface truncate capitalize" title={prob.label}>{prob.label}</div>
              <div className="flex-grow bg-surface-variant h-1.5 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${idx === 0 ? 'bg-primary' : 'bg-primary opacity-50'}`} style={{ width: `${prob.confidence}%` }}></div>
              </div>
              <div className="w-12 text-right font-label-sm text-label-sm text-on-surface-variant">{prob.confidence}%</div>
            </div>
          ))}
        </div>
        
        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-md mt-lg border-t border-outline-variant pt-lg">
          <Link to="/digit" className="text-primary font-label-sm text-label-sm hover:underline flex items-center gap-xs transition-colors group">
            <span className="material-symbols-outlined text-[16px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
            Try Digit Recognizer
          </Link>
          <button onClick={onReset} className="w-full sm:w-auto bg-primary text-on-primary px-xl py-sm rounded-lg font-label-md text-label-md hover:bg-surface-tint transition-colors shadow-sm active:scale-[0.98] flex items-center justify-center gap-xs">
            Upload another image
            <span className="material-symbols-outlined text-[18px]">upload</span>
          </button>
        </div>
      </div>
    </div>
  );
};
