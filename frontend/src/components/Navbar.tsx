import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const { pathname } = useLocation();
  const links = [
    { to: '/', label: 'Home' },
    { to: '/catdog', label: 'Cat vs Dog' },
    { to: '/digit',  label: 'Digit' },
  ];

  return (
    <nav className='fixed top-0 inset-x-0 z-50 bg-white border-b border-slate-200 h-14'>
      <div className='max-w-5xl mx-auto px-4 h-full flex items-center justify-between'>
        <Link to='/' className='flex items-center gap-2'>
          <div className='w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center'>
            <svg className='w-5 h-5 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2}
                d='M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5
                   12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542
                   7-4.477 0-8.268-2.943-9.542-7z' />
            </svg>
          </div>
          <span className='font-semibold text-slate-900'>VisionSnap</span>
        </Link>
        <div className='flex items-center gap-1'>
          {links.map(l => (
            <Link key={l.to} to={l.to}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                pathname === l.to
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}>
              {l.label}
            </Link>
          ))}
          <Link to='/catdog'
            className='ml-2 px-4 py-1.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700'>
            Try Now
          </Link>
        </div>
      </div>
    </nav>
  );
};
