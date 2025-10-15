'use client';

import { CheckCircle2, Lock, Circle } from 'lucide-react';
import { Lesson } from '@/lib/types';

interface KnowledgeTreeProps {
  lessons: Lesson[];
  completedIds: string[];
  currentId?: string;
}

export function KnowledgeTree({ lessons, completedIds, currentId }: KnowledgeTreeProps) {
  const getNodeStatus = (lessonId: string) => {
    if (completedIds.includes(lessonId)) return 'completed';
    if (lessonId === currentId) return 'current';
    
    const lesson = lessons.find(l => l.id === lessonId);
    if (lesson?.prerequisites.every(prereq => completedIds.includes(prereq))) {
      return 'unlocked';
    }
    return 'locked';
  };

  return (
    <div className="glass-card p-6">
      <h3 className="text-xl font-bold mb-6">Your Learning Path</h3>
      
      <div className="space-y-4">
        {lessons.map((lesson, idx) => {
          const status = getNodeStatus(lesson.id);
          
          return (
            <div key={lesson.id} className="relative">
              {idx < lessons.length - 1 && (
                <div className="absolute left-6 top-12 w-0.5 h-8 bg-white/10"></div>
              )}
              
              <div className={`flex items-start gap-4 p-4 rounded-lg transition-all ${
                status === 'current' ? 'bg-accent/10 border border-accent' :
                status === 'completed' ? 'bg-success/10 border border-success/30' :
                status === 'unlocked' ? 'bg-surface/50 border border-white/10 hover:bg-surface' :
                'bg-surface/30 border border-white/5 opacity-50'
              }`}>
                <div className="flex-shrink-0 mt-1">
                  {status === 'completed' && <CheckCircle2 className="w-6 h-6 text-success" />}
                  {status === 'current' && <Circle className="w-6 h-6 text-accent fill-accent" />}
                  {status === 'unlocked' && <Circle className="w-6 h-6 text-accent" />}
                  {status === 'locked' && <Lock className="w-6 h-6 text-muted" />}
                </div>
                
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">{lesson.title}</h4>
                  <p className="text-sm text-muted mb-2">{lesson.topic}</p>
                  
                  {status === 'locked' && lesson.prerequisites.length > 0 && (
                    <p className="text-xs text-muted">
                      Complete {lesson.prerequisites.length} prerequisite{lesson.prerequisites.length > 1 ? 's' : ''} first
                    </p>
                  )}
                  
                  {status === 'current' && (
                    <span className="inline-block px-2 py-1 rounded bg-accent/20 text-accent text-xs font-medium">
                      Current Lesson
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
