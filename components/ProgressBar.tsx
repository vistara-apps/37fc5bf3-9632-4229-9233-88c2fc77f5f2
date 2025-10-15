'use client';

interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full">
      <div className="flex justify-between text-sm text-muted mb-2">
        <span>{current} lessons completed</span>
        <span>{total} total</span>
      </div>
      <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-accent to-blue-400 transition-all duration-500 rounded-full"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
