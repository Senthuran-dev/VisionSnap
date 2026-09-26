
export const About = () => {
  return (
    <main className="flex-grow pt-[96px] pb-0">
      {/* Header Section */}
      <section className="max-w-container-max mx-auto px-gutter pt-[80px] pb-[64px] text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-xs bg-primary-fixed text-primary px-sm py-base rounded-full font-label-sm text-label-sm mb-lg">
          ABOUT VISIONSNAP
        </div>
        <h1 className="font-headline-lg-mobile md:font-display-lg text-headline-lg-mobile md:text-display-lg max-w-4xl mb-lg">
          Built with real ML, <span className="bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">not magic</span>
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">
          VisionSnap is designed for deployment on Render + Vercel, using production-grade deep learning models trained on real datasets. No gimmicks.
        </p>
      </section>

      {/* Models Section */}
      <section className="max-w-container-max mx-auto px-gutter py-xl">
        <div className="text-center mb-xl">
          <div className="font-label-md text-label-md text-primary mb-xs uppercase tracking-wider">OUR MODELS</div>
          <h2 className="font-headline-md md:font-headline-lg text-headline-md md:text-headline-lg">Three classifiers, one app</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          {/* Card 1 */}
          <div className="bg-surface rounded-xl border border-outline-variant relative overflow-hidden flex flex-col">
            <div className="h-[6px] w-full bg-gradient-to-r from-primary to-secondary"></div>
            <div className="p-lg flex-grow flex flex-col">
              <div className="flex items-center justify-between mb-md">
                <div className="w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">pets</span>
                </div>
                <span className="bg-primary-fixed text-primary px-sm py-base rounded-full font-label-sm text-label-sm">Transfer Learning</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-md">MobileNetV2 Classifier</h3>
              <div className="grid grid-cols-2 gap-y-sm gap-x-md text-sm mt-auto border-t border-outline-variant pt-md">
                <div className="text-on-surface-variant font-label-sm">Architecture</div>
                <div className="text-on-surface font-body-sm font-medium">MobileNetV2 (ImageNet weights)</div>
                <div className="text-on-surface-variant font-label-sm">Dataset</div>
                <div className="text-on-surface font-body-sm font-medium">ImageNet</div>
                <div className="text-on-surface-variant font-label-sm">Parameters</div>
                <div className="text-on-surface font-body-sm font-medium">~3.5M</div>
                <div className="text-on-surface-variant font-label-sm">Input Size</div>
                <div className="text-on-surface font-body-sm font-medium">224x224 RGB</div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-surface rounded-xl border border-outline-variant relative overflow-hidden flex flex-col">
            <div className="h-[6px] w-full bg-secondary"></div>
            <div className="p-lg flex-grow flex flex-col">
              <div className="flex items-center justify-between mb-md">
                <div className="w-12 h-12 bg-secondary-fixed rounded-full flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">draw</span>
                </div>
                <span className="bg-secondary-fixed text-secondary px-sm py-base rounded-full font-label-sm text-label-sm">Trained from Scratch</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-md">Custom CNNs</h3>
              <div className="grid grid-cols-2 gap-y-sm gap-x-md text-sm mt-auto border-t border-outline-variant pt-md">
                <div className="text-on-surface-variant font-label-sm">Architecture</div>
                <div className="text-on-surface font-body-sm font-medium">2-Layer ConvNets</div>
                <div className="text-on-surface-variant font-label-sm">Dataset</div>
                <div className="text-on-surface font-body-sm font-medium">MNIST &amp; EMNIST</div>
                <div className="text-on-surface-variant font-label-sm">Parameters</div>
                <div className="text-on-surface font-body-sm font-medium whitespace-nowrap">225K (Digit) / 60K (Letter)</div>
                <div className="text-on-surface-variant font-label-sm">Input Size</div>
                <div className="text-on-surface font-body-sm font-medium">28x28 Grayscale</div>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-surface rounded-xl border border-outline-variant relative overflow-hidden flex flex-col">
            <div className="h-[6px] w-full bg-gradient-to-r from-warning to-on-warning-container"></div>
            <div className="p-lg flex-grow flex flex-col">
              <div className="flex items-center justify-between mb-md">
                <div className="w-12 h-12 bg-warning-container rounded-full flex items-center justify-center text-warning">
                  <span className="material-symbols-outlined">grid_view</span>
                </div>
                <span className="bg-warning-container text-on-warning-container px-sm py-base rounded-full font-label-sm text-label-sm">Extended Pipeline</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-md">CIFAR-10 CNN</h3>
              <div className="grid grid-cols-2 gap-y-sm gap-x-md text-sm mt-auto border-t border-outline-variant pt-md">
                <div className="text-on-surface-variant font-label-sm">Architecture</div>
                <div className="text-on-surface font-body-sm font-medium">VGG-Style Net</div>
                <div className="text-on-surface-variant font-label-sm">Dataset</div>
                <div className="text-on-surface font-body-sm font-medium">CIFAR-10</div>
                <div className="text-on-surface-variant font-label-sm">Parameters</div>
                <div className="text-on-surface font-body-sm font-medium">~814K</div>
                <div className="text-on-surface-variant font-label-sm">Input Size</div>
                <div className="text-on-surface font-body-sm font-medium">32x32 RGB</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Model Comparison Detailed Section */}
      <section className="max-w-container-max mx-auto px-gutter pb-xl">
        <div className="bg-surface-container rounded-xl border border-outline-variant p-lg md:p-xl text-left">
          <h3 className="font-headline-md text-headline-md mb-lg">Model Architecture Comparison</h3>

          <div className="space-y-lg">
            <div>
              <h4 className="font-label-md text-label-md text-primary mb-xs">1. The "Universal" Image Classifier (MobileNetV2)</h4>
              <ul className="list-disc list-inside font-body-sm text-body-sm text-on-surface-variant space-y-xs ml-sm">
                <li><strong className="text-on-surface">How it was built (Methodology):</strong> Transfer Learning. It is not train this from scratch. Google trained it on 1.2 million images, and you just downloaded its pre-trained "brain" (weights).</li>
                <li><strong className="text-on-surface">Architecture:</strong> Extremely complex and deep. It uses advanced techniques like "Inverted Residual Blocks" to be highly accurate but small enough to run on mobile phones.</li>
                <li><strong className="text-on-surface">Input / Output:</strong> Takes in high-resolution 224x224 RGB (Color) images. It outputs probabilities for 1,000 different everyday objects (dogs, cars, coffee mugs, etc.).</li>
              </ul>
            </div>

            <div>
              <h4 className="font-label-md text-label-md text-secondary mb-xs">2. The CIFAR-10 CNN</h4>
              <ul className="list-disc list-inside font-body-sm text-body-sm text-on-surface-variant space-y-xs ml-sm">
                <li><strong className="text-on-surface">How it was built (Methodology):</strong> Trained entirely from scratch. Started with a blank neural network and fed it 60,000 tiny images until it learned to recognize patterns.</li>
                <li><strong className="text-on-surface">Architecture:</strong> A custom VGG-style Convolutional Neural Network (CNN). It is a classic, straightforward deep learning architecture where you stack Convolutional layers, Max Pooling layers, and Dropout layers.</li>
                <li><strong className="text-on-surface">Input / Output:</strong> Takes in very tiny, pixelated 32x32 RGB (Color) images. It only knows how to classify exactly 10 specific objects (Airplane, Car, Bird, Cat, Deer, Dog, Frog, Horse, Ship, Truck).</li>
              </ul>
            </div>

            <div>
              <h4 className="font-label-md text-label-md text-warning mb-xs">3. The Character Recognizer (MNIST / EMNIST)</h4>
              <ul className="list-disc list-inside font-body-sm text-body-sm text-on-surface-variant space-y-xs ml-sm">
                <li><strong className="text-on-surface">How it was built (Methodology):</strong> Also trained entirely from scratch.</li>
                <li><strong className="text-on-surface">Architecture:</strong> A Simple Custom CNN. Because recognizing digits is an easy task for AI, this model only needs 2 Convolutional layers to achieve 98.8% accuracy. It is the smallest and fastest model in your app (under 1 Megabyte!).</li>
                <li><strong className="text-on-surface">Input / Output:</strong> Takes in 28x28 Grayscale images (no color, just black and white). It outputs probabilities for exactly 10 digits (0-9) or 26 letters (A-Z).</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Training Pipeline Section */}
      <section className="max-w-container-max mx-auto px-gutter py-[72px]">
        <div className="text-center mb-xl">
          <div className="font-label-md text-label-md text-primary mb-xs uppercase tracking-wider">TRAINING PIPELINE</div>
          <h2 className="font-headline-md md:font-headline-lg text-headline-md md:text-headline-lg">From raw data to deployed model</h2>
        </div>
        <div className="overflow-x-auto pb-lg">
          <div className="min-w-[900px] flex items-center justify-between px-md py-lg relative">
            {/* Connecting Line */}
            <div className="absolute top-[calc(50%-12px)] left-[60px] right-[60px] h-[2px] border-t-2 border-dashed border-outline-variant -translate-y-1/2 z-0"></div>
            {/* Nodes */}
            <div className="relative z-10 flex flex-col items-center w-[120px]">
              <div className="w-full h-12 bg-surface border-2 border-outline-variant rounded-full flex items-center justify-center font-label-md text-sm text-on-surface shadow-sm mb-sm bg-white">Raw Dataset</div>
              <div className="text-center font-label-sm text-[11px] text-on-surface-variant">Images &amp; Labels</div>
            </div>
            <div className="relative z-10 flex flex-col items-center w-[120px]">
              <div className="w-full h-12 bg-surface border-2 border-outline-variant rounded-full flex items-center justify-center font-label-md text-sm text-on-surface shadow-sm mb-sm bg-white">Preprocessing</div>
              <div className="text-center font-label-sm text-[11px] text-on-surface-variant">Resize &amp; Normalize</div>
            </div>
            <div className="relative z-10 flex flex-col items-center w-[120px]">
              <div className="w-full h-12 bg-primary-fixed border-2 border-primary rounded-full flex items-center justify-center font-label-md text-sm text-primary shadow-sm mb-sm bg-white">Model Training</div>
              <div className="text-center font-label-sm text-[11px] text-on-surface-variant">TensorFlow/Keras</div>
            </div>
            <div className="relative z-10 flex flex-col items-center w-[120px]">
              <div className="w-full h-12 bg-surface border-2 border-outline-variant rounded-full flex items-center justify-center font-label-md text-sm text-on-surface shadow-sm mb-sm bg-white">Evaluation</div>
              <div className="text-center font-label-sm text-[11px] text-on-surface-variant">Test Set Metrics</div>
            </div>
            <div className="relative z-10 flex flex-col items-center w-[120px]">
              <div className="w-full h-12 bg-secondary-fixed border-2 border-secondary rounded-full flex items-center justify-center font-label-md text-sm text-secondary shadow-sm mb-sm bg-white">Saved as .tflite</div>
              <div className="text-center font-label-sm text-[11px] text-on-surface-variant">Model Export</div>
            </div>
            <div className="relative z-10 flex flex-col items-center w-[120px]">
              <div className="w-full h-12 bg-surface border-2 border-outline-variant rounded-full flex items-center justify-center font-label-md text-sm text-on-surface shadow-sm mb-sm bg-white">FastAPI Endpoint</div>
              <div className="text-center font-label-sm text-[11px] text-on-surface-variant">REST API</div>
            </div>
            <div className="relative z-10 flex flex-col items-center w-[120px]">
              <div className="w-full h-12 bg-surface border-2 border-outline-variant rounded-full flex items-center justify-center font-label-md text-sm text-on-surface shadow-sm mb-sm bg-white">Web UI</div>
              <div className="text-center font-label-sm text-[11px] text-on-surface-variant">Frontend Client</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="bg-surface-container py-[72px]">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="text-center mb-xl">
            <h2 className="font-headline-md md:font-headline-lg text-headline-md md:text-headline-lg">Tech Stack</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            {/* Backend */}
            <div className="flex flex-col items-center">
              <h3 className="font-headline-md text-headline-md mb-md text-on-surface-variant">Backend &amp; ML</h3>
              <div className="flex flex-wrap justify-center gap-sm">
                <div className="bg-surface border border-outline-variant rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm">
                  <span className="material-symbols-outlined text-primary text-[20px]">memory</span>
                  <span className="font-label-md text-sm">TensorFlow Lite</span>
                </div>
                <div className="bg-surface border border-outline-variant rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm">
                  <span className="material-symbols-outlined text-primary text-[20px]">api</span>
                  <span className="font-label-md text-sm">FastAPI</span>
                </div>
                <div className="bg-surface border border-outline-variant rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm">
                  <span className="material-symbols-outlined text-primary text-[20px]">code</span>
                  <span className="font-label-md text-sm">Python</span>
                </div>
              </div>
            </div>

            {/* Frontend */}
            <div className="flex flex-col items-center">
              <h3 className="font-headline-md text-headline-md mb-md text-on-surface-variant">Frontend</h3>
              <div className="flex flex-wrap justify-center gap-sm">
                <div className="bg-surface border border-outline-variant rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm">
                  <span className="material-symbols-outlined text-secondary text-[20px]">html</span>
                  <span className="font-label-md text-sm">HTML/CSS</span>
                </div>
                <div className="bg-surface border border-outline-variant rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm">
                  <span className="material-symbols-outlined text-secondary text-[20px]">format_paint</span>
                  <span className="font-label-md text-sm">Tailwind CSS</span>
                </div>
                <div className="bg-surface border border-outline-variant rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm">
                  <span className="material-symbols-outlined text-secondary text-[20px]">javascript</span>
                  <span className="font-label-md text-sm">React</span>
                </div>
              </div>
            </div>

            {/* Deployment */}
            <div className="flex flex-col items-center">
              <h3 className="font-headline-md text-headline-md mb-md text-on-surface-variant">Deployment</h3>
              <div className="flex flex-wrap justify-center gap-sm">
                <div className="bg-surface border border-outline-variant rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm">
                  <span className="material-symbols-outlined text-on-surface text-[20px]">cloud</span>
                  <span className="font-label-md text-sm">Render</span>
                </div>
                <div className="bg-surface border border-outline-variant rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm">
                  <span className="material-symbols-outlined text-on-surface text-[20px]">dns</span>
                  <span className="font-label-md text-sm">Vercel</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
