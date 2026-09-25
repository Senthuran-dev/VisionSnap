import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { UploadZone } from '../components/UploadZone';
import { Cifar10Result } from '../components/Cifar10Result';
import { classifyCifar } from '../services/api';
import type { CifarResultType } from '../types';

export const Cifar10 = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<CifarResultType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(async (f: File) => {
    setError(null); setResult(null); setIsLoading(true);
    try { setResult(await classifyCifar(f)); }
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
    <main className="flex-grow pt-[96px] pb-[80px] max-w-container-max mx-auto px-gutter w-full">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm mb-md">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <span className="material-symbols-outlined text-sm">chevron_right</span>
        <span className="text-on-surface-variant">Classify</span>
        <span className="material-symbols-outlined text-sm">chevron_right</span>
        <span className="text-on-surface font-medium">CIFAR-10 CNN</span>
      </nav>

      {/* Page Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-lg">
        <div>
          <h1 className="font-headline-lg text-headline-lg mb-xs">CIFAR-10 CNN Classifier</h1>
          <p className="text-on-surface-variant font-body-md text-body-md">A custom VGG-Style CNN trained on the CIFAR-10 dataset.</p>
        </div>
        <div className="flex overflow-x-auto max-w-full bg-surface-container-lowest p-1 rounded-lg border border-outline-variant shadow-sm w-max scrollbar-hide">
          <Link to="/image" className="px-4 py-2 rounded-md text-on-surface-variant font-label-md text-label-md hover:bg-surface-variant transition-colors flex items-center gap-xs whitespace-nowrap">
            <span className="material-symbols-outlined text-[18px]">image_search</span> Image Classifier
          </Link>
          <Link to="/digit" className="px-4 py-2 rounded-md text-on-surface-variant font-label-md text-label-md hover:bg-surface-variant transition-colors flex items-center gap-xs whitespace-nowrap">
            <span className="material-symbols-outlined text-[18px]">draw</span> Recognizer
          </Link>
          <button className="px-4 py-2 rounded-md bg-warning-container text-on-warning-container border border-warning-container font-label-md text-label-md shadow-sm flex items-center gap-xs whitespace-nowrap">
            <span className="material-symbols-outlined text-[18px]">grid_view</span> CIFAR-10
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-error-container border border-error text-on-error-container rounded-xl p-lg mb-lg font-body-md shadow-sm flex items-center gap-sm">
          <span className="material-symbols-outlined">error</span>
          {error}
        </div>
      )}

      {/* Sub-tabs */}
      <div className="flex gap-4 border-b border-surface-variant mb-lg">
        <button className="px-4 py-3 border-b-2 border-primary-container text-on-surface font-label-md text-label-md bg-surface rounded-t-lg shadow-sm">Upload Image</button>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
        {/* Left Column: Upload */}
        <div className={`${result ? 'lg:col-span-5' : 'lg:col-span-7'} flex flex-col gap-md`}>
          {preview ? (
            <div className="w-full bg-surface-container-lowest rounded-xl border border-outline-variant p-sm shadow-sm flex flex-col gap-md relative">
              <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden border border-outline-variant/50 bg-surface-variant">
                <img src={preview} alt="Uploaded" className="w-full h-full object-cover" />
                {result && (
                  <div className="absolute top-sm right-sm bg-white/95 backdrop-blur shadow-sm text-success px-sm py-base rounded-full flex items-center gap-xs border border-success/20 font-label-sm">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span> Done
                  </div>
                )}
                {isLoading && (
                  <div className="absolute inset-0 bg-surface/60 backdrop-blur-sm flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-primary-fixed border-t-primary rounded-full animate-spin" />
                  </div>
                )}
              </div>
              <div className="flex justify-between items-center px-xs pb-xs">
                <button onClick={reset} className="text-on-surface-variant px-md py-sm rounded-lg font-label-md hover:bg-surface-container-high transition-colors border border-outline-variant shadow-sm flex items-center gap-xs bg-surface-container-lowest">
                  <span className="material-symbols-outlined text-[18px]">image</span> Change image
                </button>
                {file && result && (
                  <button onClick={() => run(file)} disabled={isLoading} className="text-primary bg-primary-fixed hover:bg-primary-fixed-dim px-md py-sm rounded-lg font-label-md transition-colors flex items-center gap-xs shadow-sm">
                    <span className="material-symbols-outlined text-[18px]">refresh</span> Classify again
                  </button>
                )}
              </div>
            </div>
          ) : (
            <UploadZone onFile={handleFile} isLoading={isLoading} />
          )}
        </div>

        {/* Right Column: Info / Result */}
        <div className={`${result ? 'lg:col-span-7' : 'lg:col-span-5'} flex flex-col gap-lg`}>
          {result ? (
            <Cifar10Result result={result} onReset={reset} />
          ) : isLoading ? (
            <div className="bg-surface rounded-xl border border-outline-variant p-lg shadow-sm flex flex-col items-center justify-center min-h-[400px]">
              <div className="w-16 h-16 border-4 border-warning border-t-warning-container rounded-full animate-spin mb-md" />
              <p className="font-body-md text-on-surface-variant">Analyzing image with our custom CNN...</p>
            </div>
          ) : (
            <>
              {/* How it works card */}
              <div className="bg-surface rounded-xl border border-outline-variant shadow-sm p-lg">
                <h3 className="font-headline-md text-body-lg font-semibold flex items-center gap-2 mb-md text-on-surface">
                  <span className="material-symbols-outlined text-warning" style={{ fontVariationSettings: "'FILL' 1" }}>help</span>
                  CIFAR-10 Classes
                </h3>
                <div className="flex flex-col gap-md">
                  <p className="font-body-sm text-on-surface-variant">This model is trained specifically on the 10 classes of the CIFAR-10 dataset:</p>
                  <div className="grid grid-cols-2 gap-y-sm text-sm">
                    <div className="flex items-center gap-xs"><span className="text-lg">✈️</span> Airplane</div>
                    <div className="flex items-center gap-xs"><span className="text-lg">🚗</span> Automobile</div>
                    <div className="flex items-center gap-xs"><span className="text-lg">🐦</span> Bird</div>
                    <div className="flex items-center gap-xs"><span className="text-lg">🐱</span> Cat</div>
                    <div className="flex items-center gap-xs"><span className="text-lg">🦌</span> Deer</div>
                    <div className="flex items-center gap-xs"><span className="text-lg">🐶</span> Dog</div>
                    <div className="flex items-center gap-xs"><span className="text-lg">🐸</span> Frog</div>
                    <div className="flex items-center gap-xs"><span className="text-lg">🐴</span> Horse</div>
                    <div className="flex items-center gap-xs"><span className="text-lg">🚢</span> Ship</div>
                    <div className="flex items-center gap-xs"><span className="text-lg">🚛</span> Truck</div>
                  </div>
                </div>
              </div>

              {/* Model info card */}
              <div className="bg-surface rounded-xl border border-outline-variant shadow-sm p-lg">
                <h3 className="font-headline-md text-body-lg font-semibold flex items-center gap-2 mb-md text-on-surface">
                  <span className="material-symbols-outlined text-warning" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
                  Model Info
                </h3>
                <div className="flex flex-col gap-sm">
                  <div className="flex justify-between items-center py-xs border-b border-outline-variant">
                    <span className="font-body-sm text-on-surface-variant">Architecture</span>
                    <span className="bg-warning-container text-on-warning-container px-sm py-base rounded-full font-label-sm">VGG-Style CNN</span>
                  </div>
                  <div className="flex justify-between items-center py-xs border-b border-outline-variant">
                    <span className="font-body-sm text-on-surface-variant">Input Size</span>
                    <span className="font-body-sm text-on-surface font-medium">32x32 RGB</span>
                  </div>
                  <div className="flex justify-between items-center py-xs">
                    <span className="font-body-sm text-on-surface-variant">Dataset</span>
                    <span className="font-body-sm text-on-surface font-medium">CIFAR-10</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
};
