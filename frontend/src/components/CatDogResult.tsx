import type { CatDogResultType } from '../types';
import { Link } from 'react-router-dom';
import { ConfidenceBar } from './ConfidenceBar';

interface Props { result: CatDogResultType; onReset: () => void }

export const CatDogResult = ({ result, onReset }: Props) => (
  <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-lg shadow-sm flex flex-col h-full">
    {/* Top: Emerald Pill */}
    <div className="flex items-center gap-xs text-on-success-container bg-success-container w-max px-sm py-base rounded-full font-label-sm font-medium border border-success/30 mb-xl">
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
      <ConfidenceBar value={result.confidence} fillClass="bg-gradient-to-r from-primary to-secondary" />
    </div>
    
    {/* Breakdown */}
    <div className="grid grid-cols-2 gap-md mb-xl">
      <div className="bg-error-container/50 border border-error/20 rounded-lg p-md flex flex-col justify-center items-center shadow-sm">
        <span className="font-label-md text-error mb-xs">Cat</span>
        <span className="font-headline-md text-on-error-container font-bold">{result.probabilities.cat}%</span>
      </div>
      <div className="bg-success-container/50 border border-success/20 rounded-lg p-md flex flex-col justify-center items-center shadow-sm">
        <span className="font-label-md text-success mb-xs">Dog</span>
        <span className="font-headline-md text-on-success-container font-bold">{result.probabilities.dog}%</span>
      </div>
    </div>
    
    {/* Table */}
    <div className="mb-xl flex-grow">
      <h4 className="font-label-md text-on-surface-variant mb-md">Top predictions</h4>
      <div className="flex flex-col gap-md">
        <div className="flex items-center gap-sm">
          <span className={`font-body-sm w-16 ${result.label === 'Dog' ? 'font-medium text-on-surface' : 'text-on-surface-variant'}`}>Dog</span>
          <div className="flex-grow h-2 bg-surface-variant rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${result.label === 'Dog' ? 'bg-success-container0' : 'bg-outline-variant'}`} style={{ width: `${result.probabilities.dog}%` }}></div>
          </div>
          <span className={`font-body-sm w-12 text-right ${result.label === 'Dog' ? 'font-medium text-on-surface' : 'text-on-surface-variant'}`}>{result.probabilities.dog}%</span>
        </div>
        <div className="flex items-center gap-sm">
          <span className={`font-body-sm w-16 ${result.label === 'Cat' ? 'font-medium text-on-surface' : 'text-on-surface-variant'}`}>Cat</span>
          <div className="flex-grow h-2 bg-surface-variant rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${result.label === 'Cat' ? 'bg-error' : 'bg-outline-variant'}`} style={{ width: `${result.probabilities.cat}%` }}></div>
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
