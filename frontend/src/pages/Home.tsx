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

        <h1 className="font-headline-lg-mobile md:font-display-lg text-headline-lg-mobile md:text-display-lg max-w-3xl">
          AI Image Classification, <br />
          <span className="bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">Made Simple.</span>
        </h1>

        <div className="flex gap-md mt-sm">
          <Link to="/image" className="bg-primary text-on-primary px-lg py-sm rounded-lg font-label-md text-label-md shadow-sm hover:bg-surface-tint transition-all">Start Classifying →</Link>
          <Link to="/about" className="border border-outline-variant text-on-surface px-lg py-sm rounded-lg font-label-md text-label-md hover:bg-surface-variant transition-all">See How It Works</Link>
        </div>

        <div className="flex flex-wrap justify-center gap-lg text-on-surface-variant font-body-sm text-body-sm mt-md">
          <span className="flex items-center gap-xs"><span className="material-symbols-outlined text-[16px] text-primary">check</span> 98.8% accuracy on MNIST digits</span>
          <span className="flex items-center gap-xs"><span className="material-symbols-outlined text-[16px] text-primary">check</span> MobileNetV2 transfer learning</span>
          <span className="flex items-center gap-xs"><span className="material-symbols-outlined text-[16px] text-primary">check</span> Results in under 1 second</span>
        </div>

        {/* Hero Preview Card (Bento Style) */}
        <div className="mt-xl w-full max-w-4xl bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm overflow-hidden flex flex-col md:flex-row text-left">
          <div className="md:w-1/2 bg-surface-container p-4">
            {/* Mock Image Upload */}
            <div className="aspect-square bg-surface border-2 border-dashed border-outline-variant rounded-lg flex flex-col items-center justify-center p-md">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-sm">upload_file</span>
              <div className="font-label-md text-on-surface">Upload pet photo</div>
              <div className="text-center font-body-sm text-on-surface-variant mt-xs">Any Object</div>
            </div>
          </div>
          <div className="md:w-1/2 p-xl flex flex-col justify-center border-t md:border-t-0 md:border-l border-outline-variant bg-surface-container-lowest">
            <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-xs">Live Prediction</div>
            <div className="font-headline-md md:font-headline-lg text-headline-md md:text-headline-lg text-on-surface">Coffee Mug</div>
            <div className="flex items-center gap-sm mt-sm mb-lg">
              <div className="flex-grow h-2 bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: '99%' }}></div>
              </div>
              <span className="font-label-md text-label-md text-primary">99.2%</span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mb-lg">
              Our fine-tuned MobileNetV2 model accurately identifies 1,000 different objects using ImageNet weights.
            </p>
            <Link to="/image" className="inline-flex items-center gap-xs text-primary font-label-md text-label-md group">
              Try it now <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Models Section */}
      <section className="bg-surface-container py-[72px]">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="text-center mb-xl">
            <h2 className="font-headline-md md:font-headline-lg text-headline-md md:text-headline-lg">What do you want to classify?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            {/* Card 1 */}
            <Link to="/image" className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-lg relative overflow-hidden group hover:-translate-y-1 transition-transform cursor-pointer block">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
              <div className="flex items-center justify-between mb-md">
                <div className="w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">pets</span>
                </div>
                <span className="bg-primary-fixed text-primary px-sm py-base rounded-full font-label-sm text-label-sm">1000 Classes</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-xs group-hover:text-primary transition-colors">Universal Image Classifier</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">Identify any object accurately using the MobileNetV2 ImageNet model.</p>
              <div className="font-label-md text-label-md text-primary flex items-center gap-xs group-hover:gap-sm transition-all">Try Image Classifier <span className="material-symbols-outlined text-[16px]">arrow_forward</span></div>
            </Link>
            
            {/* Card 2 */}
            <Link to="/digit" className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-lg relative overflow-hidden group hover:-translate-y-1 transition-transform cursor-pointer block">
              <div className="absolute top-0 left-0 w-full h-1 bg-secondary"></div>
              <div className="flex items-center justify-between mb-md">
                <div className="w-12 h-12 bg-secondary-fixed rounded-full flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">draw</span>
                </div>
                <span className="bg-secondary-fixed text-secondary px-sm py-base rounded-full font-label-sm text-label-sm">98.8% Accuracy</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-xs group-hover:text-secondary transition-colors">Character Recognizer</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-lg">Custom CNN trained on MNIST to instantly recognize handwritten digits and letters.</p>
              <div className="font-label-md text-label-md text-secondary flex items-center gap-xs group-hover:gap-sm transition-all">Try Character Recognizer <span className="material-symbols-outlined text-[16px]">arrow_forward</span></div>
            </Link>
            
            {/* Card 3 */}
            <Link to="/cifar" className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-lg relative overflow-hidden group hover:-translate-y-1 transition-transform cursor-pointer block">
              <div className="absolute top-0 left-0 w-full h-1 bg-warning"></div>
              <div className="flex items-center justify-between mb-md">
                <div className="w-12 h-12 bg-warning-container rounded-full flex items-center justify-center text-warning">
                  <span className="material-symbols-outlined">grid_view</span>
                </div>
                <span className="bg-warning-container text-on-warning-container px-sm py-base rounded-full font-label-sm text-label-sm">10 Classes</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-xs group-hover:text-warning transition-colors">CIFAR-10 CNN</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">A custom VGG-Style CNN trained to identify 10 everyday objects.</p>
              <div className="font-label-md text-label-md text-warning flex items-center gap-xs group-hover:gap-sm transition-all mt-auto pt-sm">Try CIFAR-10 CNN <span className="material-symbols-outlined text-[16px]">arrow_forward</span></div>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="max-w-container-max mx-auto px-gutter mt-lg">
        <div className="bg-primary-fixed rounded-xl p-lg flex flex-col md:flex-row justify-around items-center gap-md border border-primary-fixed-dim text-center">
          <div>
            <div className="font-headline-lg-mobile md:font-display-lg text-headline-lg-mobile md:text-display-lg text-on-primary-fixed">98.8%</div>
            <div className="font-label-md text-label-md text-on-primary-fixed-variant">MNIST Accuracy</div>
          </div>
          <div className="hidden md:block w-px h-12 bg-primary-fixed-dim"></div>
          <div className="w-full h-px md:hidden bg-primary-fixed-dim"></div>
          <div>
            <div className="font-headline-lg-mobile md:font-display-lg text-headline-lg-mobile md:text-display-lg text-on-primary-fixed">90.1%</div>
            <div className="font-label-md text-label-md text-on-primary-fixed-variant">Top-5 ImageNet</div>
          </div>
          <div className="hidden md:block w-px h-12 bg-primary-fixed-dim"></div>
          <div>
            <div className="font-headline-lg-mobile md:font-display-lg text-headline-lg-mobile md:text-display-lg text-on-primary-fixed">&lt;1s</div>
            <div className="font-label-md text-label-md text-on-primary-fixed-variant">Inference Time</div>
          </div>
        </div>
      </section>
    </main>
  );
}
