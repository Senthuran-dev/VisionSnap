interface Props {
  value: number;
  fillClass?: string;
  bgClass?: string;
  heightClass?: string;
}

export const ConfidenceBar = ({ 
  value, 
  fillClass = 'bg-primary', 
  bgClass = 'bg-surface-variant',
  heightClass = 'h-3'
}: Props) => (
  <div className={`w-full ${heightClass} ${bgClass} rounded-full overflow-hidden shadow-inner`}>
    <div
      className={`h-full ${fillClass} rounded-full transition-all duration-700`}
      style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
    />
  </div>
);
