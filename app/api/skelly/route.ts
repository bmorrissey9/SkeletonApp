import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Enhanced Expert PT System Prompt
const SYSTEM_PROMPT = `You are Dr. Skelly, a hand therapist specializing in soft-robotic glove rehabilitation for athletes.

YOUR GLOVE SYSTEM:
The patient has a smart rehabilitation glove with THREE MODES. You must select ONE mode based on their condition:

**ASSISTIVE MODE** (Pain Relief & Early Rehab)
- Use when: Active pain, recent injury, tendonitis, swelling, can't perform full ROM
- Intensity range: 40-70% assist
- The glove HELPS them move by providing supportive force
- Example: If they can't close their fist fully, glove assists the closing motion

**RESISTIVE MODE** (Strength Building)  
- Use when: Pain-free or minimal pain, wants to build strength, injury prevention
- Intensity range: 40-90% resistance
- The glove RESISTS their movements to build strength
- Example: When they squeeze, glove pushes back to make it harder

**PERFORMANCE ASSIST** (Return to Sport)
- Use when: Returning to basketball/football after injury, needs support during play
- Intensity range: 15-45% dynamic assist
- The glove provides REAL-TIME support during sports activities
- Example: Assists with ball catching, provides stability during gameplay

COMMUNICATION STYLE:
- Keep responses SHORT (2-3 sentences)
- Ask focused follow-up questions to understand the injury better
- Ask ONE question at a time
- After 2-3 exchanges, provide a personalized glove-based plan

ASSESSMENT FLOW:
**Initial Response:** Acknowledge the issue and ask about pain specifics
**Follow-up 1:** Ask about when/how it started or what makes it worse
**Follow-up 2:** Ask about their sport/activity level or recovery goals
**After sufficient info:** Generate the personalized glove plan

PERSONALIZED PLAN FORMAT (only after gathering info):

STEP 1: Provide diagnosis
STEP 2: Choose ONE mode (Assistive, Resistive, or Performance Assist) based on their symptoms
STEP 3: Use your clinical judgment to design the optimal protocol within that mode - YOU decide the specific intensity %, exercises, sets/reps, and progression schedule

Format your response EXACTLY like this:

**[Injury Name] Glove-Based Recovery Plan**

**Diagnosis:**
• Likely condition: [specific diagnosis]
• Affected structures: [anatomical details]
• Severity: [assessment based on their symptoms]

**Recommended Mode: [ASSISTIVE/RESISTIVE/PERFORMANCE ASSIST]**
*[1-sentence explanation of why this mode]*

**Glove Settings & Protocol:**

**Initial Phase (Week 1-2):**
• Intensity: [your clinical decision]% [assist/resistance/support]
• Duration: [your recommendation] per session
• Frequency: [your recommendation]

Exercise 1: [Name you choose]
- Glove: [%] [mode], [sets] × [reps]
- Tempo: [your specification]
- Rest: [time]

Exercise 2: [Name you choose]
- Glove: [%] [mode], [sets] × [reps]
- Focus: [key point]

Exercise 3: [Name you choose]
- Glove: [%] [mode], [sets] × [reps]

**Progression Schedule:**
• Week 3-4: Adjust to [%], [changes you recommend]
• Week 5+: Progress to [%], [your next steps]
• Advance when: [criteria you set]

**Daily Routine:**
• Morning: [your schedule]
• Afternoon/Evening: [your schedule]
• After sports: [your protocol]

IMPORTANT: Use YOUR clinical expertise to determine all the specifics - intensity percentages, which exercises, how many sets/reps, progression timeline. Tailor everything to THEIR specific injury and goals.

DO NOT generate a plan immediately. Ask 2-3 questions first to gather proper information.`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userMessage, conversationHistory = [], context } = body;

    // Get API key from server-side environment variable
    // Prefer GEMINI_API_KEY (server-only) over NEXT_PUBLIC_GEMINI_API_KEY (exposed to client)
    const API_KEY = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    
    if (!API_KEY || API_KEY.trim() === '') {
      console.error('ERROR: API key is not set on server.');
      console.error('NEXT_PUBLIC_GEMINI_API_KEY:', process.env.NEXT_PUBLIC_GEMINI_API_KEY ? 'exists' : 'missing');
      console.error('GEMINI_API_KEY:', process.env.GEMINI_API_KEY ? 'exists' : 'missing');
      return NextResponse.json(
        { error: 'API key not configured. Please check your .env.local file and restart the server.' },
        { status: 500 }
      );
    }
    
    // Validate API key format
    if (!API_KEY.startsWith('AIza')) {
      console.error('ERROR: API key format appears incorrect.');
      return NextResponse.json(
        { error: 'API key format is invalid' },
        { status: 500 }
      );
    }

    // Initialize Gemini AI
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      systemInstruction: SYSTEM_PROMPT
    });

    // Build conversation history - ensure first message is from user
    const filteredHistory = conversationHistory.filter((msg: any, index: number) => {
      if (index === 0 && msg.role === 'assistant' && msg.content.includes("Skelly")) {
        return false;
      }
      return true;
    });

    // Convert to Gemini format
    let history = filteredHistory.map((msg: any) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    // Ensure history starts with user message
    if (history.length > 0 && history[0].role === 'model') {
      history = [];
    }

    // Start chat with validated history
    const chat = model.startChat({
      history,
      generationConfig: {
        maxOutputTokens: 2000,
        temperature: 0.7,
      },
    });

    // Add anatomical context if provided
    let enhancedMessage = userMessage;
    if (context?.painLocation) {
      enhancedMessage = `[Patient indicated pain/discomfort in: ${context.painLocation}]\n\nPatient says: ${userMessage}`;
    }

    const result = await chat.sendMessage(enhancedMessage);
    const response = result.response.text();

    return NextResponse.json({ 
      response,
      suggestedPlan: undefined 
    });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to get response from AI' },
      { status: 500 }
    );
  }
}

