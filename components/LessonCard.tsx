'use client';

import { useState } from 'react';
import { CheckCircle2, Lock, MessageCircle, Bookmark, Share2 } from 'lucide-react';
import { Lesson } from '@/lib/types';

interface LessonCardProps {
  lesson: Lesson;
  isCompleted?: boolean;
  isLocked?: boolean;
  onComplete?: () => void;
  onClarify?: () => void;
}

export function LessonCard({ 
  lesson, 
  isCompleted = false, 
  isLocked = false,
  onComplete,
  onClarify 
}: LessonCardProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  if (isLocked) {
    return (
      <div className="lesson-card relative overflow-hidden opacity-60">
        <div className="absolute inset-0 backdrop-blur-sm bg-surface/80 flex items-center justify-center z-10">
          <div className="text-center">
            <Lock className="w-12 h-12 text-muted mx-auto mb-2" />
            <p className="text-sm text-muted">Complete prerequisites to unlock</p>
          </div>
        </div>
        <div className="blur-sm">
          <h3 className="text-xl font-semibold mb-2">{lesson.title}</h3>
          <p className="text-muted">{lesson.content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="lesson-card animate-slide-up">
      {isCompleted && (
        <div className="absolute top-4 right-4">
          <CheckCircle2 className="w-6 h-6 text-success" />
        </div>
      )}
      
      <div className="flex items-center gap-2 mb-4">
        <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-medium">
          {lesson.topic}
        </span>
        <span className="px-3 py-1 rounded-full bg-surface text-muted text-xs">
          {lesson.difficulty}
        </span>
      </div>

      <h3 className="text-2xl font-bold mb-4">{lesson.title}</h3>
      
      <div className="bg-gradient-to-br from-blue-900/50 to-indigo-900/50 rounded-lg p-6 mb-6 border border-accent/20">
        <p className="text-base leading-relaxed">{lesson.content}</p>
      </div>

      <div className="flex items-center justify-between text-sm text-muted mb-6">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
          {lesson.estimatedReadTime}s read
        </span>
      </div>

      {!isCompleted && (
        <div className="flex gap-3">
          <button 
            onClick={onComplete}
            className="btn-primary flex-1"
          >
            Got it! ✓
          </button>
          <button 
            onClick={onClarify}
            className="btn-secondary flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            I'm confused
          </button>
        </div>
      )}

      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/10">
        <button 
          onClick={() => setIsBookmarked(!isBookmarked)}
          className="flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
        >
          <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-accent text-accent' : ''}`} />
          {isBookmarked ? 'Saved' : 'Save'}
        </button>
        <button className="flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors">
          <Share2 className="w-4 h-4" />
          Share
        </button>
      </div>
    </div>
  );
}
