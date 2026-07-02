import { useRef, useEffect, useState } from 'react';

interface Props { onPredict: (blob: Blob) => void; isLoading: boolean }

export const DrawingCanvas = ({ onPredict, isLoading }: Props) => {
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const drawingRef  = useRef(false);
  const [hasDrawn, setHasDrawn] = useState(false);

  const initCanvas = () => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth   = 18;
    ctx.lineCap     = 'round';
    ctx.lineJoin    = 'round';
  };
  useEffect(initCanvas, []);

  const getXY = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>,
    canvas: HTMLCanvasElement
  ) => {
    const rect = canvas.getBoundingClientRect();
    const sx = canvas.width  / rect.width;
    const sy = canvas.height / rect.height;
    if ('touches' in e) return {
      x: (e.touches[0].clientX - rect.left) * sx,
      y: (e.touches[0].clientY - rect.top)  * sy,
    };
    return { x: (e.clientX - rect.left) * sx, y: (e.clientY - rect.top) * sy };
  };

  const onStart = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const canvas = canvasRef.current; if (!canvas) return;
    const { x, y } = getXY(e, canvas);
    canvas.getContext('2d')!.beginPath();
    canvas.getContext('2d')!.moveTo(x, y);
    drawingRef.current = true;
    if (!hasDrawn) setHasDrawn(true);
  };

  const onMove = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    if (!drawingRef.current) return;
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const { x, y } = getXY(e, canvas);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const onEnd = () => { drawingRef.current = false; };

  const clear = () => { initCanvas(); setHasDrawn(false); };

  const predict = () => {
    canvasRef.current?.toBlob(b => b && onPredict(b), 'image/png');
  };

  return (
    <div className='flex flex-col gap-4'>
      <div className='relative rounded-xl overflow-hidden border border-slate-200'>
        <canvas ref={canvasRef} width={280} height={280}
          className='w-full touch-none cursor-crosshair block bg-white'
          onMouseDown={onStart} onMouseMove={onMove}
          onMouseUp={onEnd}    onMouseLeave={onEnd}
          onTouchStart={onStart} onTouchMove={onMove} onTouchEnd={onEnd}
        />
        {!hasDrawn && (
          <div className='absolute inset-0 flex items-center justify-center pointer-events-none'>
            <span className='text-7xl font-bold text-slate-100 select-none'>0–9</span>
          </div>
        )}
      </div>
      <div className='flex gap-3'>
        <button onClick={clear} disabled={isLoading}
          className='px-4 py-2.5 border border-slate-300 rounded-lg text-slate-600
                     text-sm font-medium hover:bg-slate-50 disabled:opacity-40'>
          Clear
        </button>
        <button onClick={predict} disabled={!hasDrawn || isLoading}
          className='flex-1 py-2.5 bg-sky-500 text-white rounded-lg text-sm font-semibold
                     hover:bg-sky-600 disabled:opacity-40 disabled:cursor-not-allowed'>
          {isLoading ? 'Classifying...' : 'Classify Digit →'}
        </button>
      </div>
      <p className='text-xs text-slate-400 text-center'>
        Draw large and centred · use bold strokes
      </p>
    </div>
  );
};
