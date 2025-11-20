# 🚀 Quick Start Guide

## Your Skeleton App is Ready!

The development server is already running in the background. 

### Access Your App

Open your browser and navigate to:
**http://localhost:3000**

The app will automatically redirect you to the Plans page.

---

## 📍 Navigation

### 1. **Plans** (Default Page)
- View all 3 training modes
- Click any card to see detailed information
- Click "Connect to Glove" to test the mock signal system
- Watch the glove status indicator in the top-right

### 2. **Skelly (Chat Beta)**
- Chat with the AI assistant powered by Gemini 2.0 Flash
- Try asking:
  - "My wrist hurts when I flex it"
  - "I want to build grip strength"
  - "I need help returning to rock climbing"
- Skelly will recommend a plan and provide a link to view it

### 3. **Settings**
- Minimal placeholder for future features
- Mock glove connection interface
- Theme and notification settings

---

## 🎯 Key Features to Test

### Mock Glove Connection
1. Go to **Plans**
2. Click on any training mode card
3. Click **"Connect to Glove"**
4. Watch for:
   - Success animation and message
   - Status indicator turning green (top-right)
   - Signal console showing JSON output
   - Auto-disconnect after 5 seconds

### AI Chat Assistant
1. Navigate to **Skelly**
2. Type a message about hand pain or injury
3. Watch Skelly analyze and recommend a plan
4. Click "View Recommended Plan" to open it directly

### Responsive Design
- Resize your browser window
- Test on mobile (Chrome DevTools)
- Notice smooth transitions and adaptive layout

---

## 🔧 Development Commands

```bash
# Start dev server (already running)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

---

## 🎨 What's Included

✅ **3 Hardcoded Training Modes**
- Resistive Mode (Strength Training)
- Assistive Mode (Rehabilitation)
- Performance Assist Mode (In-Game Use)

✅ **AI-Powered Chat** (Gemini 2.0 Flash)
- Natural language processing
- Context-aware conversations
- Plan recommendations

✅ **Mock Glove Integration**
- Signal generation
- Status indicator
- Console output

✅ **Modern UI/UX**
- Dark mode aesthetic
- Smooth animations (Framer Motion)
- Responsive design
- Cursor/ChatGPT-inspired interface

---

## 🐛 Troubleshooting

### Dev Server Not Running?
```bash
npm run dev
```

### Port 3000 Already in Use?
The server will automatically try port 3001, 3002, etc.

### API Key Issues?
Check `.env.local` has:
```env
NEXT_PUBLIC_GEMINI_API_KEY=AIzaSyDflfGxaL6rSYy_cYccLL4NqAf4ymEUU98
```

### Clear Cache
```bash
rm -rf .next
npm run dev
```

---

## 📱 Test on Mobile

1. Find your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Access from phone: `http://YOUR_IP:3000`
3. Make sure you're on the same WiFi network

---

## 🎉 Next Steps

1. **Test all features** - Click around, try the chat, connect to glove
2. **Check responsiveness** - Resize window, test mobile view
3. **Review code** - Explore the clean, organized structure
4. **Customize** - Adjust colors, content, or add features

---

**Enjoy your Skeleton MVP! 🦴**

Need help? Check the main README.md or review the code comments.









