import { Link } from 'react-router-dom';

export const Home = () => (
  <div className='max-w-5xl mx-auto px-4 py-20'>
    {/* Hero */}
    <div className='text-center mb-16'>
      <span className='inline-block bg-indigo-50 text-indigo-600 text-xs font-semibold
        px-3 py-1.5 rounded-full mb-6 tracking-wider uppercase'>
        Powered by MobileNetV2 · TensorFlow
      </span>
      <h1 className='text-5xl font-bold text-slate-900 mb-4 leading-tight'>
        AI Image Recognition<br />
        <span className='text-transparent bg-clip-text bg-gradient-to-r
          from-indigo-500 to-sky-400'>
          Made Simple
        </span>
      </h1>
      <p className='text-lg text-slate-500 max-w-xl mx-auto mb-8'>
        Upload a pet photo or draw a digit — get an instant AI prediction
        with a confidence score.
      </p>
      <div className='flex items-center justify-center gap-3 flex-wrap'>
        <Link to='/catdog'
          className='px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium
                     hover:bg-indigo-700 transition-colors'>
          Start Classifying →
        </Link>
        <Link to='/digit'
          className='px-6 py-3 border border-indigo-200 text-indigo-600 rounded-lg
                     font-medium hover:bg-indigo-50 transition-colors'>
          Try Digit Recognizer
        </Link>
      </div>
    </div>

    {/* Mode cards */}
    <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-12'>
      {[
        { to: '/catdog', emoji: '🐾', title: 'Cat vs Dog Detector',
          desc: 'Upload any pet photo. MobileNetV2 identifies cats and dogs with confidence.',
          chip: 'MobileNetV2', acc: '~84%', chipColor: 'indigo' },
        { to: '/digit', emoji: '✏️', title: 'Digit Recognizer',
          desc: 'Draw a digit (0–9) on the canvas. Custom CNN trained on MNIST predicts instantly.',
          chip: 'Custom CNN', acc: '~98%', chipColor: 'sky' },
      ].map(c => (
        <Link key={c.to} to={c.to}
          className='bg-white border border-slate-200 rounded-xl p-6
                     hover:border-indigo-300 hover:shadow-md transition-all'>
          <div className='text-3xl mb-4'>{c.emoji}</div>
          <h3 className='text-lg font-semibold text-slate-900 mb-2'>{c.title}</h3>
          <p className='text-sm text-slate-500 mb-4'>{c.desc}</p>
          <div className='flex items-center gap-2 text-xs text-slate-400'>
            <span className={`bg-${c.chipColor}-50 text-${c.chipColor}-600 px-2 py-0.5 rounded`}>
              {c.chip}
            </span>
            <span>{c.acc} accuracy</span>
          </div>
        </Link>
      ))}
    </div>

    {/* Stats bar */}
    <div className='bg-indigo-50 rounded-xl p-8 grid grid-cols-3 gap-8 text-center'>
      {[
        { val: '98%', lbl: 'MNIST digit accuracy' },
        { val: '84%', lbl: 'Cat vs Dog accuracy' },
        { val: '<1s', lbl: 'Average inference time' },
      ].map(s => (
        <div key={s.lbl}>
          <div className='text-3xl font-bold text-indigo-600 mb-1'>{s.val}</div>
          <div className='text-sm text-slate-500'>{s.lbl}</div>
        </div>
      ))}
    </div>
  </div>
);
