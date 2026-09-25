import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const { pathname } = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-surface-variant shadow-sm">
      <nav className="flex justify-between items-center px-lg h-16 max-w-container-max mx-auto">
        <div className="flex items-center gap-sm">
          <img alt="VisionSnap Logo" className="w-6 h-6 object-contain rounded-md" src="data:image/png;base64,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" />
          <Link to="/" className="font-headline-md text-headline-md font-bold text-primary">VisionSnap</Link>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex gap-lg items-center">
          <Link to="/" className={`font-body-md text-body-md transition-colors cursor-pointer ${pathname === '/' ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}>Home</Link>
          <Link to="/image" className={`font-body-md text-body-md transition-colors cursor-pointer ${pathname.startsWith('/image') ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}>Image Classifier</Link>
          <Link to="/digit" className={`font-body-md text-body-md transition-colors cursor-pointer ${pathname.startsWith('/digit') ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}>Digit Recognizer</Link>
          <Link to="/cifar" className={`font-body-md text-body-md transition-colors cursor-pointer flex items-center gap-xs ${pathname.startsWith('/cifar') ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}>
            CIFAR-10 <span className="bg-warning-container text-on-warning-container text-[10px] px-1.5 py-0.5 rounded-full font-bold">NEW</span>
          </Link>
          <Link to="/about" className={`font-body-md text-body-md transition-colors cursor-pointer ${pathname === '/about' ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}>About</Link>
        </div>
        
        <div className="hidden md:block">
          <Link to="/image" className="bg-primary text-on-primary px-4 py-2 rounded-lg font-label-md text-label-md hover:bg-surface-tint transition-all active:scale-95">Try Now</Link>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-on-surface-variant p-2 -mr-2">
            <span className="material-symbols-outlined text-[24px]">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-surface border-b border-surface-variant px-lg py-md flex flex-col gap-md shadow-md absolute w-full left-0 top-16">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className={`font-body-md text-body-md py-2 ${pathname === '/' ? 'text-primary font-semibold' : 'text-on-surface-variant'}`}>Home</Link>
          <Link to="/image" onClick={() => setIsMobileMenuOpen(false)} className={`font-body-md text-body-md py-2 ${pathname.startsWith('/image') ? 'text-primary font-semibold' : 'text-on-surface-variant'}`}>Image Classifier</Link>
          <Link to="/digit" onClick={() => setIsMobileMenuOpen(false)} className={`font-body-md text-body-md py-2 ${pathname.startsWith('/digit') ? 'text-primary font-semibold' : 'text-on-surface-variant'}`}>Digit Recognizer</Link>
          <Link to="/cifar" onClick={() => setIsMobileMenuOpen(false)} className={`font-body-md text-body-md py-2 flex items-center justify-between ${pathname.startsWith('/cifar') ? 'text-primary font-semibold' : 'text-on-surface-variant'}`}>
            CIFAR-10 <span className="bg-warning-container text-on-warning-container text-[10px] px-1.5 py-0.5 rounded-full font-bold">NEW</span>
          </Link>
          <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className={`font-body-md text-body-md py-2 ${pathname === '/about' ? 'text-primary font-semibold' : 'text-on-surface-variant'}`}>About</Link>
          <Link to="/image" onClick={() => setIsMobileMenuOpen(false)} className="bg-primary text-on-primary px-4 py-3 mt-2 rounded-lg font-label-md text-label-md text-center hover:bg-surface-tint transition-colors">Try Now</Link>
        </div>
      )}
    </header>
  );
};
