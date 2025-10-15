export interface Lesson {
  id: string;
  title: string;
  content: string;
  topic: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  prerequisites: string[];
  estimatedReadTime: number;
}

export interface User {
  fid: string;
  walletAddress?: string;
  streakCount: number;
  lastLessonTimestamp?: Date;
  preferredLessonTime?: string;
  isPremium: boolean;
  onboardingComplete: boolean;
}

export interface LessonCompletion {
  userId: string;
  lessonId: string;
  completedAt: Date;
  clarificationAsked: boolean;
  clarificationThread?: string[];
  confidenceRating: number;
}

export interface KnowledgeGraph {
  userId: string;
  nodesCompleted: string[];
  weakPoints: string[];
  nextRecommended: string[];
  lastUpdated: Date;
}

export interface Badge {
  userId: string;
  milestoneType: '7day' | '30day' | '90day';
  mintedAt: Date;
  tokenId?: string;
  transactionHash?: string;
}
