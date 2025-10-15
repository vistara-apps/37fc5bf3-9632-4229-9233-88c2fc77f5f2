'use client';

import { useState } from 'react';
import { Send, X, Sparkles } from 'lucide-react';

interface ClarifyChatProps {
  lessonTitle: string;
  onClose: () => void;
  onComplete: () => void;
}

export function ClarifyChat({ lessonTitle, onClose, onComplete }: ClarifyChatProps) {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'ai'; content: string }>>([
    {
      role: 'ai',
      content: `I'm here to help clarify "${lessonTitle}". What's confusing you?`
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateMockResponse(userMessage);
      setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  const generateMockResponse = (question: string): string => {
    const responses = [
      "Great question! Let me break that down further. The key concept here is that blockchain transactions are immutable, meaning once they're recorded, they can't be changed. This is what makes them trustworthy.",
      "Think of it this way: imagine a shared Google Doc that everyone can read, but no one can edit past entries. That's similar to how blockchain works - transparent and permanent.",
      "The difference is in who controls the system. Traditional finance has central authorities (banks), while DeFi uses code (smart contracts) that anyone can verify and no one can manipulate.",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
      <div className="glass-card w-full max-w-2xl max-h-[80vh] flex flex-col animate-slide-up">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <h3 className="font-semibold">AI Clarification</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-surface rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => (
            <div 
              key={idx}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[80%] rounded-lg p-4 ${
                  msg.role === 'user' 
                    ? 'bg-accent text-white' 
                    : 'bg-surface border border-white/10'
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.content}</p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-surface border border-white/10 rounded-lg p-4">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-accent rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                  <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-white/10">
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask your question..."
              className="flex-1 bg-surface border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors"
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim()}
              className="btn-primary px-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <button 
            onClick={onComplete}
            className="w-full btn-secondary"
          >
            I get it now! Mark as complete
          </button>
        </div>
      </div>
    </div>
  );
}
