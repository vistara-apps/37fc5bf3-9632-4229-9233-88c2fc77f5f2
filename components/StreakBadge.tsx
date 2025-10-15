'use client';

import { Flame, Trophy } from 'lucide-react';

interface StreakBadgeProps {
  count: number;
  variant?: 'active' | 'frozen' | 'milestone';
}

export function StreakBadge({ count, variant = 'active' }: StreakBadgeProps) {
  if (variant === 'milestone') {
    return (
      <div className="streak-badge animate-pulse-slow">
        <Trophy className="w-5 h-5" />
        <span className="text-lg">{count} Day Milestone!</span>
      </div>
    );
  }

  if (variant === 'frozen') {
    return (
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-700 text-gray-400">
        <Flame className="w-5 h-5" />
        <span className="text-lg">{count} days</span>
        <span className="text-xs">(frozen)</span>
      </div>
    );
  }

  return (
    <div className="streak-badge">
      <Flame className="w-5 h-5 animate-pulse" />
      <span className="text-lg">{count} day streak</span>
    </div>
  );
}
