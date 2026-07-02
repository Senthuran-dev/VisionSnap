import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="flex-grow pt-[96px] pb-[80px]">
      {/* Hero Section */}
      <section className="max-w-container-max mx-auto px-gutter text-center flex flex-col items-center gap-lg">
        <div className="inline-flex items-center gap-xs bg-primary-fixed text-on-primary-fixed px-sm py-base rounded-full font-label-sm text-label-sm">
          <span className="material-symbols-outlined text-[16px]">bolt</span>
          Powered by MobileNetV2 &amp; TensorFlow
        </div>
        
        <h1 className="font-display-lg text-display-lg max-w-3xl">
          AI Image Classification, <br/>
          <span className="bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">Made Simple.</span>
        </h1>
        
        <div className="flex gap-md mt-sm">
          <Link to="/catdog" className="bg-primary text-on-primary px-lg py-sm rounded-lg font-label-md text-label-md shadow-sm hover:bg-surface-tint transition-all">Start Classifying →</Link>
          <Link to="/about" className="border border-outline-variant text-on-surface px-lg py-sm rounded-lg font-label-md text-label-md hover:bg-surface-variant transition-all">See How It Works</Link>
        </div>
        
        <div className="flex flex-wrap justify-center gap-lg text-on-surface-variant font-body-sm text-body-sm mt-md">
          <span className="flex items-center gap-xs"><span className="material-symbols-outlined text-[16px] text-primary">check</span> 98% accuracy on MNIST digits</span>
          <span className="flex items-center gap-xs"><span className="material-symbols-outlined text-[16px] text-primary">check</span> MobileNetV2 transfer learning</span>
          <span className="flex items-center gap-xs"><span className="material-symbols-outlined text-[16px] text-primary">check</span> Results in under 1 second</span>
        </div>
        
        {/* Hero Preview Card (Bento Style) */}
        <div className="mt-xl w-full max-w-4xl bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm overflow-hidden flex flex-col md:flex-row text-left">
          <div className="md:w-1/2 bg-surface-container p-4">
            <img alt="Hero Dog" className="w-full h-64 object-cover rounded-lg border border-outline-variant" src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1000&auto=format&fit=crop" />
          </div>
          <div className="md:w-1/2 p-lg flex flex-col justify-center gap-md">
            <div className="inline-flex items-center gap-xs bg-secondary-fixed text-on-secondary-fixed px-sm py-base rounded-full font-label-sm text-label-sm w-max">
              <span className="material-symbols-outlined text-[16px]">task_alt</span> Classification Complete
            </div>
            <h3 className="font-headline-lg text-headline-lg">Dog <span className="material-symbols-outlined align-middle">pets</span></h3>
            <div className="w-full bg-surface-container rounded-full h-2 mt-xs">
              <div className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full" style={{ width: '87%' }}></div>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Confidence Score: 87%</p>
          </div>
        </div>
      </section>

      {/* Mode Selection Section */}
      <section className="max-w-container-max mx-auto px-gutter mt-xxl py-xl">
        <div className="text-center mb-xl">
          <h2 className="font-headline-lg text-headline-lg">What do you want to classify?</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          {/* Card 1 */}
          <Link to="/catdog" className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-lg relative overflow-hidden group hover:-translate-y-1 transition-transform cursor-pointer block">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
            <div className="w-16 h-16 bg-primary-container rounded-full flex items-center justify-center mb-md">
              <span className="material-symbols-outlined text-on-primary-container text-3xl">pets</span>
            </div>
            <h3 className="font-headline-md text-headline-md mb-xs">Cat vs Dog Detector</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-lg">Utilizes MobileNetV2 architecture for high-speed, accurate pet identification.</p>
            <div className="font-label-md text-label-md text-primary flex items-center gap-xs group-hover:gap-sm transition-all">Try Cat vs Dog <span className="material-symbols-outlined text-[16px]">arrow_forward</span></div>
          </Link>
          
          {/* Card 2 */}
          <Link to="/digit" className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-lg relative overflow-hidden group hover:-translate-y-1 transition-transform cursor-pointer block">
            <div className="absolute top-0 left-0 w-full h-1 bg-secondary"></div>
            <div className="w-16 h-16 bg-secondary-container rounded-full flex items-center justify-center mb-md">
              <span className="material-symbols-outlined text-on-secondary-container text-3xl">draw</span>
            </div>
            <h3 className="font-headline-md text-headline-md mb-xs">Digit Recognizer</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-lg">Custom CNN trained on the MNIST dataset for robust handwritten digit parsing.</p>
            <div className="font-label-md text-label-md text-secondary flex items-center gap-xs group-hover:gap-sm transition-all">Try Digit Recognizer <span className="material-symbols-outlined text-[16px]">arrow_forward</span></div>
          </Link>
        </div>
      </section>

      {/* Accuracy Stats Bar */}
      <section className="max-w-container-max mx-auto px-gutter mt-lg">
        <div className="bg-primary-fixed rounded-xl p-lg flex flex-col md:flex-row justify-around items-center gap-md border border-primary-fixed-dim text-center">
          <div>
            <div className="font-display-lg text-display-lg text-on-primary-fixed">98%</div>
            <div className="font-label-md text-label-md text-on-primary-fixed-variant">MNIST Accuracy</div>
          </div>
          <div className="hidden md:block w-px h-12 bg-primary-fixed-dim"></div>
          <div>
            <div className="font-display-lg text-display-lg text-on-primary-fixed">84%</div>
            <div className="font-label-md text-label-md text-on-primary-fixed-variant">Cat/Dog Accuracy</div>
          </div>
          <div className="hidden md:block w-px h-12 bg-primary-fixed-dim"></div>
          <div>
            <div className="font-display-lg text-display-lg text-on-primary-fixed">&lt;1s</div>
            <div className="font-label-md text-label-md text-on-primary-fixed-variant">Inference Time</div>
          </div>
        </div>
      </section>
    </main>
  );
}
