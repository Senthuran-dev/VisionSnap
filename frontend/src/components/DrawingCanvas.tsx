import { useRef, useEffect, useState, forwardRef, useImperativeHandle } from 'react';

export interface DrawingCanvasHandle {
  clear: () => void;
}

interface Props { onPredict: (blob: Blob) => void; isLoading: boolean; mode?: 'digit' | 'letter' }

export const DrawingCanvas = forwardRef<DrawingCanvasHandle, Props>(({ onPredict, isLoading, mode = 'digit' }, ref) => {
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
    if (isLoading) return;
    const canvas = canvasRef.current; if (!canvas) return;
    const { x, y } = getXY(e, canvas);
    canvas.getContext('2d')!.beginPath();
    canvas.getContext('2d')!.moveTo(x, y);
    drawingRef.current = true;
    if (!hasDrawn) setHasDrawn(true);
  };

  const onMove = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    if (!drawingRef.current || isLoading) return;
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const { x, y } = getXY(e, canvas);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const onEnd = () => { drawingRef.current = false; };

  const clear = () => { initCanvas(); setHasDrawn(false); };

  useImperativeHandle(ref, () => ({ clear }));

  const predict = () => {
    canvasRef.current?.toBlob(b => b && onPredict(b), 'image/png');
  };

  return (
    <div className="flex flex-col gap-md h-full">
      <div className="bg-surface rounded-xl border border-outline-variant shadow-sm overflow-hidden flex flex-col flex-grow">
        <div className="p-4 border-b border-surface-variant flex justify-between items-center bg-surface-container-lowest">
          <h2 className="font-headline-md text-body-lg font-semibold">{mode === 'digit' ? 'Draw your digit' : 'Draw your letter'}</h2>
          <button onClick={clear} disabled={isLoading} className="text-on-surface-variant hover:text-error transition-colors flex items-center gap-1 font-label-sm text-label-sm disabled:opacity-50">
            <span className="material-symbols-outlined text-sm">delete</span> Clear
          </button>
        </div>
        <div className="p-lg flex-grow flex flex-col items-center justify-center bg-surface-container-low">
          {/* Canvas Area */}
          <div className="w-full max-w-[380px] aspect-square bg-[#FAFAFA] border-2 border-dashed border-outline-variant rounded-lg relative flex items-center justify-center group hover:border-secondary-container transition-colors cursor-crosshair shadow-inner overflow-hidden">
            {!hasDrawn && <span className="text-[120px] font-bold text-surface-variant/50 select-none absolute pointer-events-none">{mode === 'digit' ? '0-9' : 'A-Z'}</span>}
            <canvas ref={canvasRef} width={280} height={280}
              className="w-full h-full touch-none block"
              onMouseDown={onStart} onMouseMove={onMove}
              onMouseUp={onEnd} onMouseLeave={onEnd}
              onTouchStart={onStart} onTouchMove={onMove} onTouchEnd={onEnd}
            />
          </div>
        </div>
      </div>
      <button onClick={predict} disabled={!hasDrawn || isLoading} className="w-full py-4 bg-secondary-container text-on-secondary-container rounded-lg font-label-md text-label-md flex items-center justify-center gap-2 hover:bg-[#20a8f4] transition-colors shadow-sm group disabled:opacity-50 disabled:cursor-not-allowed">
        {isLoading ? 'Classifying...' : `Classify ${mode === 'digit' ? 'Digit' : 'Letter'}`}
        {!isLoading && <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>}
      </button>
    </div>
  );
});
