'use client';

import { useState, useEffect } from 'react';
import { Flame, BookOpen, TrendingUp, Settings2, Menu } from 'lucide-react';
import { LessonCard } from '@/components/LessonCard';
import { StreakBadge } from '@/components/StreakBadge';
import { ClarifyChat } from '@/components/ClarifyChat';
import { KnowledgeTree } from '@/components/KnowledgeTree';
import { ProgressBar } from '@/components/ProgressBar';
import { PremiumModal } from '@/components/PremiumModal';
import { mockLessons, mockUser, mockKnowledgeGraph } from '@/lib/mock-data';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';

export default function Home() {
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<string[]>(mockKnowledgeGraph.nodesCompleted);
  const [showClarify, setShowClarify] = useState(false);
  const [showKnowledgeTree, setShowKnowledgeTree] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [streakCount, setStreakCount] = useState(mockUser.streakCount);
  const [showMilestone, setShowMilestone] = useState(false);

  const currentLesson = mockLessons[currentLessonIndex];
  const lessonsCompletedToday = 3; // Mock value
  const dailyLimit = mockUser.isPremium ? Infinity : 5;

  const handleCompleteLesson = () => {
    if (!completedLessons.includes(currentLesson.id)) {
      const newCompleted = [...completedLessons, currentLesson.id];
      setCompletedLessons(newCompleted);
      
      // Check for milestone
      if ((streakCount + 1) % 7 === 0) {
        setShowMilestone(true);
        setTimeout(() => setShowMilestone(false), 3000);
      }
      
      setStreakCount(prev => prev + 1);
    }

    // Move to next lesson or show premium modal
    if (currentLessonIndex < mockLessons.length - 1) {
      if (lessonsCompletedToday >= dailyLimit) {
        setShowPremiumModal(true);
      } else {
        setCurrentLessonIndex(prev => prev + 1);
      }
    }
  };

  const handleClarifyComplete = () => {
    setShowClarify(false);
    handleCompleteLesson();
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="glass-card sticky top-0 z-40 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-blue-500 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">LearnLoop</h1>
                <p className="text-xs text-muted">Your Web3 Tutor</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Wallet>
                <ConnectWallet>
                  <button className="btn-secondary text-sm px-4 py-2">
                    Connect Wallet
                  </button>
                </ConnectWallet>
              </Wallet>
              <button className="p-2 hover:bg-surface rounded-lg transition-colors">
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Stats Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="text-sm text-muted">Current Streak</span>
            </div>
            <p className="text-2xl font-bold">{streakCount} days</p>
          </div>

          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-5 h-5 text-accent" />
              <span className="text-sm text-muted">Completed</span>
            </div>
            <p className="text-2xl font-bold">{completedLessons.length}/{mockLessons.length}</p>
          </div>

          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-success" />
              <span className="text-sm text-muted">Today</span>
            </div>
            <p className="text-2xl font-bold">{lessonsCompletedToday}/{dailyLimit}</p>
          </div>
        </div>

        {/* Streak Badge */}
        {showMilestone ? (
          <div className="flex justify-center animate-slide-up">
            <StreakBadge count={streakCount} variant="milestone" />
          </div>
        ) : (
          <div className="flex justify-center">
            <StreakBadge count={streakCount} />
          </div>
        )}

        {/* Progress Bar */}
        <ProgressBar current={completedLessons.length} total={mockLessons.length} />

        {/* View Toggle */}
        <div className="flex gap-2">
          <button 
            onClick={() => setShowKnowledgeTree(false)}
            className={`flex-1 py-3 rounded-lg font-medium transition-all ${
              !showKnowledgeTree 
                ? 'bg-accent text-white' 
                : 'bg-surface/50 text-muted hover:bg-surface'
            }`}
          >
            Today's Lesson
          </button>
          <button 
            onClick={() => setShowKnowledgeTree(true)}
            className={`flex-1 py-3 rounded-lg font-medium transition-all ${
              showKnowledgeTree 
                ? 'bg-accent text-white' 
                : 'bg-surface/50 text-muted hover:bg-surface'
            }`}
          >
            Learning Path
          </button>
        </div>

        {/* Content Area */}
        {showKnowledgeTree ? (
          <KnowledgeTree 
            lessons={mockLessons}
            completedIds={completedLessons}
            currentId={currentLesson.id}
          />
        ) : (
          <LessonCard
            lesson={currentLesson}
            isCompleted={completedLessons.includes(currentLesson.id)}
            onComplete={handleCompleteLesson}
            onClarify={() => setShowClarify(true)}
          />
        )}

        {/* Footer CTA */}
        {!mockUser.isPremium && (
          <div className="glass-card p-6 text-center">
            <h3 className="text-lg font-bold mb-2">Want to learn faster?</h3>
            <p className="text-muted mb-4">
              Unlock unlimited lessons and advanced topics
            </p>
            <button 
              onClick={() => setShowPremiumModal(true)}
              className="btn-primary"
            >
              Upgrade to Premium
            </button>
          </div>
        )}
      </main>

      {/* Modals */}
      {showClarify && (
        <ClarifyChat
          lessonTitle={currentLesson.title}
          onClose={() => setShowClarify(false)}
          onComplete={handleClarifyComplete}
        />
      )}

      {showPremiumModal && (
        <PremiumModal
          onClose={() => setShowPremiumModal(false)}
          onUnlock={() => {
            // Handle premium unlock transaction
            setShowPremiumModal(false);
            alert('Premium unlock transaction initiated!');
          }}
        />
      )}
    </div>
  );
}
