# Skeleton - Hand Rehabilitation Companion

A modern, full-stack MVP web application designed to pair with a soft-robotic glove for hand injury recovery and rehabilitation.

![Skeleton App](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=flat-square&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8?style=flat-square&logo=tailwind-css)

## 🌟 Features

### 🏋️ Training Plans
- **Resistive Mode**: Strength training and injury prevention
- **Assistive Mode**: Rehabilitation and tendon support
- **Performance Assist Mode**: Real-time in-game support

Each plan includes detailed information about:
- Purpose and target muscles
- Use cases and training schedules
- Mock glove connection with signal output
- Beautiful card-based UI with smooth animations

### 🤖 Skelly AI Assistant
- AI-powered chat interface using **Gemini 2.0 Flash**
- Natural language injury diagnosis
- Intelligent plan recommendations
- Real-time conversation with context awareness
- 3D hand preview placeholder for future enhancements

### 🔌 Mock Glove Integration
- Connection status indicator
- Mock signal output with JSON payload
- Signal console for debugging
- Auto-disconnect simulation
- Visual feedback and animations

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd SkeletonApp
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create a \`.env.local\` file (already configured):
\`\`\`env
NEXT_PUBLIC_GEMINI_API_KEY=your_api_key_here
\`\`\`

4. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Design System

### Color Palette
- **Background**: `#0f0f0f` to `#1a1a1a`
- **Foreground**: `#e5e5e5`
- **Accent Cyan**: `#06b6d4`
- **Accent Blue**: `#3b82f6`
- **Card**: `#1f1f1f` / `#2a2a2a` (hover)
- **Border**: `#333333`
- **Muted Text**: `#a3a3a3`

### Typography
- Font: **Inter** (Google Fonts)
- Weights: 300, 400, 500, 600, 700

### Animations
- Smooth transitions (200-300ms)
- Framer Motion for complex animations
- Pulse effects for connections
- Fade-in effects for content

## 📁 Project Structure

\`\`\`
SkeletonApp/
├── app/                    # Next.js App Router pages
│   ├── plans/             # Training plans page
│   ├── skelly/            # AI chat interface
│   ├── settings/          # Settings page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Navigation.tsx     # Top navbar
│   ├── GloveStatus.tsx    # Connection indicator
│   ├── PlanCard.tsx       # Plan display cards
│   ├── PlanDetail.tsx     # Plan detail modal
│   ├── ChatInterface.tsx  # Chat UI
│   ├── MessageBubble.tsx  # Chat messages
│   └── ConsolePanel.tsx   # Signal output
├── lib/                   # Utility functions
│   ├── planData.ts        # Hardcoded training data
│   ├── mockGlove.ts       # Mock glove signals
│   └── skellyAI.ts        # Gemini AI integration
├── types/                 # TypeScript definitions
│   └── index.ts
└── public/                # Static assets
\`\`\`

## 🔧 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5.6
- **Styling**: TailwindCSS 3.4
- **Animations**: Framer Motion 11
- **Icons**: Lucide React
- **AI**: Google Gemini 2.0 Flash
- **UI Components**: Headless UI

## 🎯 Key Components

### Training Plans
Hardcoded plan data with three modes:
- Each plan has detailed descriptions
- Mock signal generation on connection
- Visual feedback and animations
- Deep linking support from chat

### Skelly AI
- Powered by Gemini 2.0 Flash API
- Context-aware conversations
- Keyword fallback system
- Plan recommendations with direct links
- Real-time typing indicators

### Mock Glove System
- Simulated Bluetooth connection
- JSON signal output format
- Auto-disconnect after 5 seconds
- Console panel for debugging

## 🌐 Pages

1. **Plans** (`/plans`) - Main view with all training modes
2. **Skelly** (`/skelly`) - AI chat assistant with 3D preview
3. **Settings** (`/settings`) - Configuration placeholder

## 🔒 Environment Variables

\`\`\`env
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
\`\`\`

## 📱 Responsive Design

- **Mobile**: Single column layout, bottom navigation
- **Tablet**: Grid layout for plans, collapsible chat
- **Desktop**: Full multi-column experience

## 🎨 Aesthetic

The design follows the modern, minimal aesthetic of Cursor and ChatGPT:
- Dark mode only
- Smooth, fluid animations
- High contrast for accessibility
- Professional futuristic look
- Rounded corners and soft shadows

## 🚧 Future Enhancements

- [ ] Real Bluetooth glove integration
- [ ] Interactive 3D hand model
- [ ] User authentication and profiles
- [ ] Training session history
- [ ] Progress tracking and analytics
- [ ] Real-time force feedback visualization
- [ ] Mobile app (React Native)

## 📄 License

This project is part of an MVP for rehabilitation technology.

## 👥 Support

For questions or support, please contact the development team.

---

**Built with ❤️ for hand rehabilitation**








