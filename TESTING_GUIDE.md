# 🧪 Quick Testing Guide

## Before You Start
✅ Dev server is running on **http://localhost:3000**
✅ All dependencies installed
✅ Gemini API key configured

---

## 🔥 Quick Test Sequence (5 minutes)

### 1️⃣ Test AI Chat with Expert Persona (2 min)

**Navigate to**: http://localhost:3000/skelly

**Action**:
```
Type: "I have pain in my thumb when I grip things during rock climbing"
```

**✅ Expected Result**:
- Dr. Skelly introduces themselves as a PT specialist
- Asks professional follow-up questions about:
  - When the pain started
  - Specific movements that hurt
  - Any swelling or stiffness
  - Your climbing frequency/intensity
- NO console errors (check browser DevTools)
- Professional, empathetic tone

---

### 2️⃣ Test Interactive Hand Model (1 min)

**While on**: http://localhost:3000/skelly

**Action**:
1. Look at the right panel (desktop view)
2. Hover over different parts of the hand → Labels appear
3. Click on "Thumb MCP" (base of thumb)
4. Notice it highlights in cyan
5. Panel below shows: "Selected Area: Thumb metacarpophalangeal joint / base of thumb"

**✅ Expected Result**:
- Hand areas highlight on hover
- Click registers and area stays selected
- Status changes to "Active"

---

### 3️⃣ Test Context Integration (2 min)

**Action**:
```
With thumb MCP still selected, type:
"It hurts when I make a pinching motion"

Send the message
```

**✅ Expected Result**:
- Skelly's response mentions the SPECIFIC location (thumb MCP joint)
- Generates a detailed, phase-based therapy plan
- Plan includes:
  ✓ Clinical impression (e.g., "This sounds like De Quervain's tenosynovitis...")
  ✓ Treatment goals
  ✓ Phase 1, 2, 3, 4 protocols with timelines
  ✓ Specific exercises (names, sets, reps)
  ✓ When to use heat/ice
  ✓ Precautions
  ✓ Expected recovery timeline
- May suggest Assistive Mode glove
- Selection clears after message sent

---

### 4️⃣ Test Modal Positioning Fix (30 sec)

**Navigate to**: http://localhost:3000/plans

**Action**:
1. Click on "Resistive Mode" card
2. Modal should appear

**✅ Expected Result**:
- Modal appears **centered** on screen
- NOT in bottom-right corner
- Fully visible, no cutoff
- Can scroll within modal
- Click outside or X button closes it

---

### 5️⃣ Test Text Cutoff Fix (30 sec)

**While on**: http://localhost:3000/plans

**Action**:
1. Look at the "Training Plans" heading
2. Resize browser window (narrow and wide)
3. Try on mobile view (DevTools → Toggle device toolbar)

**✅ Expected Result**:
- "Training Plans" text fully visible
- No text cut off on left or right edges
- Scales properly on mobile
- Description text also fully visible

---

## 🐛 What to Check for Errors

### Open Browser Console (F12)
**Should see**:
✅ No red errors
✅ Only info/debug messages
✅ When sending chat: "🤖 Mock Glove Signal Sent..." (when connecting glove)

**Should NOT see**:
❌ "First content should be with role 'user'" error
❌ Any API authentication errors
❌ Component rendering errors

---

## 🎯 Advanced Testing

### Test Conversation Context
1. Have a multi-turn conversation with Skelly
2. Reference something from earlier in the conversation
3. ✅ Skelly should remember and reference previous context

### Test Different Injuries
Try these prompts:
- "I have carpal tunnel syndrome"
- "My wrist hurts when I type"
- "I need to strengthen my grip for tennis"
- "I just had trigger finger surgery"

✅ Each should get a unique, tailored response and plan

### Test Different Hand Areas
Click on:
- Central wrist
- Index finger PIP
- Hypothenar (pinky side of palm)
- Radial wrist

✅ Each area should be correctly identified and used in AI context

---

## 📱 Mobile Testing

### Responsive Checks
1. Set browser to iPhone 12 size (DevTools)
2. Navigate through all pages
3. ✅ Everything should be readable and accessible
4. ✅ Buttons should be easily tappable

### Note:
Interactive hand model is hidden on mobile (lg:flex) - this is intentional for better mobile UX

---

## ✅ Success Criteria

All of these should pass:

- [ ] No console errors when using chat
- [ ] Skelly responds as professional PT
- [ ] Therapy plans are detailed and unique (not generic)
- [ ] Hand model clickable areas work
- [ ] Pain location appears in Skelly's responses
- [ ] Modal appears centered, not in corner
- [ ] All text fully visible on all screen sizes
- [ ] Multi-turn conversations maintain context
- [ ] Glove connection works from Plans page
- [ ] Navigation smooth between pages

---

## 🚨 If Something's Not Working

### Chat not responding
- Check console for API errors
- Verify API key in `.env.local`
- Check network tab for failed requests

### Hand model not appearing
- You might be on mobile/small screen (hidden on purpose)
- Try desktop view or make window wider

### Modal still in wrong position
- Hard refresh the page (Ctrl+Shift+R)
- Clear browser cache

---

## 🎉 You're Done!

If all tests pass, the application is fully functional with all requested features implemented!

**Key Features Now Live**:
✅ Expert AI therapist persona
✅ Dynamic, personalized therapy plans  
✅ Interactive anatomical hand model
✅ Context-aware conversations
✅ Zero API errors
✅ Perfect UI/UX

**Ready to use!** 🚀








