import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { DrawingCanvas, type DrawingCanvasHandle } from '../components/DrawingCanvas';
import { DigitResult }    from '../components/DigitResult';
import { classifyDigit, classifyLetter }  from '../services/api';
import type { DigitResultType, LetterResultType } from '../types';

export const DigitRecognizer = () => {
  const canvasRef = useRef<DrawingCanvasHandle>(null);
  const [mode, setMode] = useState<'digit' | 'letter'>('digit');
  const [result,    setResult]    = useState<DigitResultType | LetterResultType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error,     setError]     = useState<string | null>(null);

  const handlePredict = async (blob: Blob) => {
    setError(null); setResult(null); setIsLoading(true);
    try   { 
      if (mode === 'digit') {
        setResult(await classifyDigit(blob)); 
      } else {
        setResult(await classifyLetter(blob));
      }
    }
    catch { setError('Classification failed. Draw a bolder, clearer character.'); }
    finally { setIsLoading(false); }
  };

  const reset = () => { setResult(null); setError(null); canvasRef.current?.clear(); };

  const handleModeChange = (newMode: 'digit' | 'letter') => {
    setMode(newMode);
    reset();
  };

  return (
    <main className="flex-grow pt-[96px] pb-[80px] max-w-container-max mx-auto px-gutter w-full">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm mb-md">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <span className="material-symbols-outlined text-sm">chevron_right</span>
        <span className="text-on-surface-variant">Classify</span>
        <span className="material-symbols-outlined text-sm">chevron_right</span>
        <span className="text-on-surface font-medium">Character Recognizer</span>
      </nav>

      {/* Page Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-lg">
        <div>
          <h1 className="font-headline-lg text-headline-lg mb-xs">Character Recognizer</h1>
          <p className="text-on-surface-variant font-body-md text-body-md">Identify handwritten numbers or letters using our custom CNN models.</p>
        </div>
        <div className="flex overflow-x-auto max-w-full bg-surface-container-lowest p-1 rounded-lg border border-outline-variant shadow-sm w-max scrollbar-hide">
          <Link to="/image" className="px-4 py-2 rounded-md text-on-surface-variant font-label-md text-label-md hover:bg-surface-variant transition-colors flex items-center gap-xs whitespace-nowrap">
            <span className="material-symbols-outlined text-[18px]">image_search</span> Image Classifier
          </Link>
          <button className="px-4 py-2 rounded-md bg-secondary-container text-on-secondary-container border border-secondary-container font-label-md text-label-md shadow-sm flex items-center gap-xs whitespace-nowrap">
            <span className="material-symbols-outlined text-[18px]">draw</span> Recognizer
          </button>
          <Link to="/cifar" className="px-4 py-2 rounded-md text-on-surface-variant font-label-md text-label-md hover:bg-surface-variant transition-colors flex items-center gap-xs whitespace-nowrap">
            <span className="material-symbols-outlined text-[18px]">grid_view</span> CIFAR-10
          </Link>
        </div>
      </div>

      {error && (
        <div className="bg-error-container border border-error text-on-error-container rounded-xl p-lg mb-lg font-body-md shadow-sm flex items-center gap-sm">
          <span className="material-symbols-outlined">error</span>
          {error}
        </div>
      )}

      {/* Sub-tabs for modes */}
      <div className="flex gap-4 border-b border-surface-variant mb-lg">
        <button 
          onClick={() => handleModeChange('digit')}
          className={`px-4 py-3 border-b-2 font-label-md text-label-md transition-colors ${mode === 'digit' ? 'border-secondary-container text-on-surface bg-surface rounded-t-lg shadow-sm' : 'border-transparent text-on-surface-variant hover:text-on-surface'}`}
        >
          Digit Mode
        </button>
        <button 
          onClick={() => handleModeChange('letter')}
          className={`px-4 py-3 border-b-2 font-label-md text-label-md transition-colors ${mode === 'letter' ? 'border-secondary-container text-on-surface bg-surface rounded-t-lg shadow-sm' : 'border-transparent text-on-surface-variant hover:text-on-surface'}`}
        >
          Letter Mode
        </button>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
        {/* Left Column: Canvas */}
        <div className={`${result ? 'lg:col-span-5' : 'lg:col-span-7'} flex flex-col gap-md`}>
          <DrawingCanvas ref={canvasRef} onPredict={handlePredict} isLoading={isLoading} mode={mode} />
        </div>

        {/* Right Column: Info & Examples / Result */}
        <div className={`${result ? 'lg:col-span-7' : 'lg:col-span-5'} flex flex-col gap-lg`}>
          {result ? (
            <DigitResult result={result} onReset={reset} />
          ) : (
            <>
              {/* Tips */}
              <div className="bg-surface rounded-xl border border-outline-variant shadow-sm p-lg">
                <h3 className="font-headline-md text-body-lg font-semibold flex items-center gap-2 mb-md text-on-surface">
                  <span className="material-symbols-outlined text-secondary-container" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
                  Drawing Tips
                </h3>
                <ul className="space-y-3 font-body-sm text-body-sm text-on-surface-variant">
                  <li className="flex items-start gap-2">
                    <span className="text-secondary-container font-bold mt-0.5">•</span>
                    Draw the {mode} as large and centered as possible within the canvas.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary-container font-bold mt-0.5">•</span>
                    Use a single, continuous stroke where natural.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary-container font-bold mt-0.5">•</span>
                    Avoid overly complex loops or extreme slant.
                  </li>
                </ul>
              </div>

              {/* Examples */}
              <div className="bg-surface rounded-xl border border-outline-variant shadow-sm p-lg">
                <h3 className="font-headline-md text-body-lg font-semibold mb-md text-on-surface">Example {mode === 'digit' ? 'Digits' : 'Letters'}</h3>
                <div className="grid grid-cols-5 gap-2">
                  {(mode === 'digit' 
                    ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] 
                    : ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']
                  ).map(item => (
                    <div key={item} className="aspect-square bg-surface-container-low rounded border border-surface-variant flex items-center justify-center font-headline-lg-mobile sm:font-display-lg text-headline-lg-mobile sm:text-display-lg text-on-surface-variant opacity-60">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
};
