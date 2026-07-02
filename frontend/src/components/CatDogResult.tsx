import type { CatDogResultType } from '../types';
import { Link } from 'react-router-dom';

interface Props { result: CatDogResultType; onReset: () => void }

export const CatDogResult = ({ result, onReset }: Props) => (
  <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-lg shadow-sm flex flex-col h-full">
    {/* Top: Emerald Pill */}
    <div className="flex items-center gap-xs text-emerald-700 bg-emerald-50 w-max px-sm py-base rounded-full font-label-sm font-medium border border-emerald-200 mb-xl">
      <span className="material-symbols-outlined text-[16px]">verified</span> Classification Complete
    </div>
    
    {/* Middle: Prediction */}
    <div className="flex flex-col items-center mb-xl">
      <span className="text-on-surface-variant font-label-md mb-sm uppercase tracking-wider text-[11px]">Predicted class</span>
      <div className="flex items-center gap-md">
        <span className="text-[56px] leading-none drop-shadow-sm">{result.label === 'Cat' ? '🐱' : '🐶'}</span>
        <span className="text-[40px] font-bold text-on-surface leading-none tracking-tight">{result.label}</span>
      </div>
    </div>
    
    {/* Confidence Bar */}
    <div className="mb-xl">
      <div className="flex justify-between items-end mb-sm">
        <span className="font-label-md text-on-surface">Confidence Score</span>
        <span className="font-headline-md text-primary font-bold">{result.confidence}%</span>
      </div>
      <div className="w-full h-3 bg-surface-variant rounded-full overflow-hidden shadow-inner">
        <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full" style={{ width: `${result.confidence}%` }}></div>
      </div>
    </div>
    
    {/* Breakdown */}
    <div className="grid grid-cols-2 gap-md mb-xl">
      <div className="bg-red-50/50 border border-red-100 rounded-lg p-md flex flex-col justify-center items-center shadow-sm">
        <span className="font-label-md text-red-600 mb-xs">Cat</span>
        <span className="font-headline-md text-red-700 font-bold">{result.probabilities.cat}%</span>
      </div>
      <div className="bg-emerald-50/50 border border-emerald-100 rounded-lg p-md flex flex-col justify-center items-center shadow-sm">
        <span className="font-label-md text-emerald-600 mb-xs">Dog</span>
        <span className="font-headline-md text-emerald-700 font-bold">{result.probabilities.dog}%</span>
      </div>
    </div>
    
    {/* Table */}
    <div className="mb-xl flex-grow">
      <h4 className="font-label-md text-on-surface-variant mb-md">Top predictions</h4>
      <div className="flex flex-col gap-md">
        <div className="flex items-center gap-sm">
          <span className={`font-body-sm w-16 ${result.label === 'Dog' ? 'font-medium text-on-surface' : 'text-on-surface-variant'}`}>Dog</span>
          <div className="flex-grow h-2 bg-surface-variant rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${result.label === 'Dog' ? 'bg-emerald-500' : 'bg-outline-variant'}`} style={{ width: `${result.probabilities.dog}%` }}></div>
          </div>
          <span className={`font-body-sm w-12 text-right ${result.label === 'Dog' ? 'font-medium text-on-surface' : 'text-on-surface-variant'}`}>{result.probabilities.dog}%</span>
        </div>
        <div className="flex items-center gap-sm">
          <span className={`font-body-sm w-16 ${result.label === 'Cat' ? 'font-medium text-on-surface' : 'text-on-surface-variant'}`}>Cat</span>
          <div className="flex-grow h-2 bg-surface-variant rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${result.label === 'Cat' ? 'bg-red-400' : 'bg-outline-variant'}`} style={{ width: `${result.probabilities.cat}%` }}></div>
          </div>
          <span className={`font-body-sm w-12 text-right ${result.label === 'Cat' ? 'font-medium text-on-surface' : 'text-on-surface-variant'}`}>{result.probabilities.cat}%</span>
        </div>
      </div>
    </div>
    
    {/* Actions */}
    <div className="flex flex-col gap-sm mt-auto mb-lg">
      <button onClick={onReset} className="w-full bg-primary text-on-primary py-sm rounded-lg font-label-md hover:bg-surface-tint transition-colors shadow-sm">Upload another image</button>
      <Link to="/digit" className="w-full text-center bg-transparent text-primary py-sm rounded-lg font-label-md hover:bg-surface-container-low transition-colors border border-transparent hover:border-primary-fixed-dim">Try Digit Recognizer</Link>
    </div>
    
    {/* Footer */}
    <div className="pt-sm border-t border-outline-variant/50 text-center">
      <span className="font-body-sm text-on-surface-variant/80 text-[12px]">Model: MobileNetV2</span>
    </div>
  </div>
);
