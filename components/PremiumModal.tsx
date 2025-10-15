'use client';

import { X, Zap, Crown, Users } from 'lucide-react';

interface PremiumModalProps {
  onClose: () => void;
  onUnlock: () => void;
}

export function PremiumModal({ onClose, onUnlock }: PremiumModalProps) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-card w-full max-w-md animate-slide-up">
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Crown className="w-6 h-6 text-yellow-500" />
            <h3 className="text-xl font-bold">Unlock Premium</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-surface rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="text-center">
            <p className="text-2xl font-bold mb-2">You're on fire! 🔥</p>
            <p className="text-muted">
              You've hit your daily limit. Unlock unlimited learning for 30 days.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-surface/50">
              <Zap className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">Unlimited Lessons</p>
                <p className="text-sm text-muted">Learn at your own pace, no daily limits</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-surface/50">
              <Crown className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">Advanced Topics</p>
                <p className="text-sm text-muted">Access DeFi Deep Dive, DAOs, and more</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-surface/50">
              <Users className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">Expert AMAs</p>
                <p className="text-sm text-muted">Join live sessions with Web3 leaders</p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-gradient-to-r from-accent/20 to-blue-500/20 border border-accent/30">
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-bold">30-Day Access</span>
              <span className="text-2xl font-bold">0.001 ETH</span>
            </div>
            <p className="text-sm text-muted">One-time payment on Base (~$2.50)</p>
          </div>

          <button 
            onClick={onUnlock}
            className="w-full btn-primary text-lg py-4"
          >
            Unlock Premium Now
          </button>

          <p className="text-xs text-center text-muted">
            Payment processed securely on Base L2. Cancel anytime.
          </p>
        </div>
      </div>
    </div>
  );
}
