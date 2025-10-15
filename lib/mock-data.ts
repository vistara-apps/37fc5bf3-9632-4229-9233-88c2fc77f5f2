import { Lesson } from './types';

export const mockLessons: Lesson[] = [
  {
    id: '1',
    title: 'What is DeFi?',
    content: 'DeFi (Decentralized Finance) lets you do banking stuff like lending, borrowing, and trading without traditional banks. Instead, smart contracts on blockchains handle everything automatically. Think of it as finance running on code instead of institutions.',
    topic: 'DeFi',
    difficulty: 'beginner',
    prerequisites: [],
    estimatedReadTime: 30,
  },
  {
    id: '2',
    title: 'Understanding Gas Fees',
    content: 'Gas fees are like transaction costs on Ethereum. When you send crypto or interact with smart contracts, miners/validators need payment for processing. Higher gas = faster processing. Base (Layer 2) makes these fees much cheaper!',
    topic: 'Blockchain Basics',
    difficulty: 'beginner',
    prerequisites: [],
    estimatedReadTime: 30,
  },
  {
    id: '3',
    title: 'Liquidity Pools Explained',
    content: 'Liquidity pools are like community piggy banks for trading. Users deposit token pairs (e.g., ETH + USDC), and traders swap between them. Depositors earn fees from each trade. It\'s how decentralized exchanges work without order books.',
    topic: 'DeFi',
    difficulty: 'intermediate',
    prerequisites: ['1'],
    estimatedReadTime: 30,
  },
  {
    id: '4',
    title: 'What are Smart Contracts?',
    content: 'Smart contracts are self-executing programs on blockchains. They automatically enforce agreements when conditions are met. Like a vending machine: insert money → get snack. No middleman needed. They power all DeFi apps.',
    topic: 'Blockchain Basics',
    difficulty: 'beginner',
    prerequisites: [],
    estimatedReadTime: 30,
  },
  {
    id: '5',
    title: 'NFTs Beyond Art',
    content: 'NFTs aren\'t just JPEGs! They prove ownership of unique digital items: concert tickets, game items, domain names, even real estate deeds. The blockchain verifies "this is the original" and tracks who owns it.',
    topic: 'NFTs',
    difficulty: 'beginner',
    prerequisites: [],
    estimatedReadTime: 30,
  },
];

export const mockUser = {
  fid: 'user123',
  walletAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
  streakCount: 12,
  lastLessonTimestamp: new Date(),
  isPremium: false,
  onboardingComplete: true,
};

export const mockKnowledgeGraph = {
  userId: 'user123',
  nodesCompleted: ['1', '2', '4'],
  weakPoints: ['liquidity-pools', 'impermanent-loss'],
  nextRecommended: ['3', '5'],
  lastUpdated: new Date(),
};
