type Color = 'indigo' | 'sky' | 'emerald';

const fills: Record<Color, string> = {
  indigo:  'from-indigo-500 to-sky-400',
  sky:     'from-sky-400 to-cyan-400',
  emerald: 'from-emerald-400 to-teal-400',
};

interface Props { value: number; color?: Color }

export const ConfidenceBar = ({ value, color = 'indigo' }: Props) => (
  <div className='w-full h-3 bg-slate-100 rounded-full overflow-hidden'>
    <div
      className={`h-full bg-gradient-to-r ${fills[color]} rounded-full transition-all duration-700`}
      style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
    />
  </div>
);
