# LearnLoop - Your Web3 Tutor

A Farcaster-native AI tutor delivering personalized 30-second Web3 lessons with intelligent knowledge tracking, instant clarifications, and streak-based progression.

## Features

- **Progressive Knowledge Graph**: AI tracks every lesson completed and builds personalized learning paths
- **Instant Clarify Button**: Get AI-powered clarifications on any confusing concept
- **Streak-Based Rewards**: Unlock premium content and badges by maintaining daily streaks
- **Knowledge Tree Visualization**: See your learning progress as an interactive skill tree
- **Premium Unlocks**: Micro-transactions on Base for unlimited lessons and expert AMAs

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base L2 (via OnchainKit)
- **Styling**: Tailwind CSS with custom design system
- **Wallet**: OnchainKit wallet integration
- **Icons**: Lucide React

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` from `.env.local.example` and add your API keys

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Design System

The app uses a BASE theme with:
- Dark blue background (#0a0f1e)
- Base blue accents (#0052ff)
- Glassmorphic cards with backdrop blur
- Smooth animations and transitions
- Mobile-first responsive design

## Key Components

- `LessonCard`: Displays 30-second lessons with completion tracking
- `StreakBadge`: Shows current streak with milestone animations
- `ClarifyChat`: AI-powered Q&A interface for lesson clarifications
- `KnowledgeTree`: Interactive visualization of learning progress
- `PremiumModal`: Upgrade flow for unlimited access

## Deployment

Deploy to Vercel:

```bash
npm run build
```

The app is optimized for Farcaster Frames and Base Mini Apps.

## License

MIT
