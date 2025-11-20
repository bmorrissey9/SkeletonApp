import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI with API key from environment variable
const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';

if (!API_KEY) {
  console.error('ERROR: NEXT_PUBLIC_GEMINI_API_KEY is not set. Skelly AI will not work.');
  console.error('Current env:', process.env.NEXT_PUBLIC_GEMINI_API_KEY ? 'Key exists but might be empty' : 'Key does not exist');
}

// Validate API key format (should start with AIza)
if (API_KEY && !API_KEY.startsWith('AIza')) {
  console.warn('Warning: API key format looks incorrect. Expected to start with "AIza"');
}

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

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

Example conversation:
User: "My thumb hurts when I catch basketballs"
You: "That sounds like a thumb ligament strain. Where exactly is the pain - at the base of your thumb or the joint?"

User: "At the base"
You: "Got it. When did this start, and does it hurt during other gripping activities too?"

User: "Started last week after practice, hurts when I grip tight"
You: "Perfect, I have enough info. Here's your personalized plan:

**Thumb Ligament Strain - Basketball Recovery**

**Diagnosis:**
• Likely condition: Ulnar collateral ligament sprain (gamekeeper's thumb)
• Affected structures: UCL of thumb MCP joint
• Severity: Mild-moderate (acute onset, activity-related)

**Recommended Mode: ASSISTIVE MODE**

**Glove Protocol:**
• Starting intensity: 55% assist
• Session duration: 15 minutes
• Frequency: 3× daily (morning, afternoon, evening)
• When to use: During all hand exercises and light activities

**Detailed Exercise Protocol:**
1. Thumb Opposition with Glove Support:
   - Glove setting: 55% assist
   - Sets × Reps: 3 × 12
   - Tempo: Touch each fingertip slowly, glove helps with movement
   - Rest: 45 seconds between sets
   
2. Gentle Ball Squeezes:
   - Glove setting: 40% assist (lower for pain control)
   - Sets × Reps: 2 × 20
   - Key focus: Let glove support the grip, no forcing
   
3. Thumb Flexion/Extension:
   - Glove setting: 50% assist
   - Sets × Reps: 3 × 15
   - Ice immediately after

**Intensity Progression:**
• Week 1-2: Stay at 55% assist
• Week 3: Reduce to 45% assist if pain <3/10
• Week 4+: Transition to 35% assist, add light resistance
• Advance when: Can grip basketball pain-free

**Daily Schedule:**
• Morning (7-8am): Full protocol above at 55% assist
• Afternoon (2-3pm): Light gripping only at 45% assist
• Evening (7-8pm): Full protocol, end with 10-min ice"

DO NOT generate a plan immediately. Ask 2-3 questions first to gather proper information.`;

interface SkellyContext {
  painLocation?: string;
  anatomicalArea?: string;
}

export async function getSkellyResponse(
  userMessage: string, 
  conversationHistory: Array<{role: string, content: string}> = [],
  context?: SkellyContext
): Promise<{response: string, suggestedPlan?: string}> {
  try {
    // Re-read API key at runtime to ensure it's available (for client-side)
    const runtimeApiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || API_KEY;
    
    if (!runtimeApiKey || runtimeApiKey.trim() === '') {
      console.error('API Key is missing. Cannot call Gemini API.');
      console.error('API_KEY value:', API_KEY ? `${API_KEY.substring(0, 10)}...` : 'undefined');
      console.error('runtimeApiKey value:', runtimeApiKey ? `${runtimeApiKey.substring(0, 10)}...` : 'undefined');
      return getFallbackResponse(userMessage);
    }

    // Create a new instance with the runtime API key to ensure it's fresh
    const runtimeGenAI = new GoogleGenerativeAI(runtimeApiKey);
    
    const model = runtimeGenAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      systemInstruction: SYSTEM_PROMPT
    });
    
    // Build conversation history - CRITICAL FIX: Ensure first message is always from user
    // Filter out initial assistant greeting and any leading assistant messages
    const filteredHistory = conversationHistory.filter((msg, index) => {
      // Skip the initial assistant greeting
      if (index === 0 && msg.role === 'assistant' && msg.content.includes("Skelly")) {
        return false;
      }
      return true;
    });

    // Convert to Gemini format
    let history = filteredHistory.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    // CRITICAL: If history starts with model message, remove it or start fresh
    // Gemini requires first message to be from user
    if (history.length > 0 && history[0].role === 'model') {
      history = []; // Start fresh conversation if history would begin with model
    }

    // Start chat with validated history
    const chat = model.startChat({
      history,
      generationConfig: {
        maxOutputTokens: 2000,
        temperature: 0.7,
      },
    });

    // Add anatomical context if user clicked on hand model
    let enhancedMessage = userMessage;
    if (context?.painLocation) {
      enhancedMessage = `[Patient indicated pain/discomfort in: ${context.painLocation}]\n\nPatient says: ${userMessage}`;
    }

    const result = await chat.sendMessage(enhancedMessage);
    const response = result.response.text();

    // No longer linking to hardcoded plans - personalized plans are in the chat
    return { response, suggestedPlan: undefined };
  } catch (error) {
    console.error('Gemini API Error:', error);
    return getFallbackResponse(userMessage);
  }
}

// Export the context interface for use in components
export type { SkellyContext };

// Fallback keyword-based matching (backup if API fails)
function getFallbackResponse(message: string): {response: string, suggestedPlan?: string} {
  const lowerMessage = message.toLowerCase();
  
  const keywords = {
    assistive: ['pain', 'hurt', 'swelling', 'sore', 'tendon', 'stiff', 'rehabilitation', 'rehab', 'injury', 'injured'],
    resistive: ['strength', 'stronger', 'weak', 'build', 'train', 'climbing', 'lifting', 'grip'],
    performance: ['game', 'play', 'sport', 'return', 'maintenance', 'activity']
  };

  let suggestedPlan: string | undefined;
  let response = "I'm having trouble connecting to my full knowledge base right now, but I can still help. ";

  // Check for pain/injury indicators
  if (keywords.assistive.some(keyword => lowerMessage.includes(keyword))) {
    suggestedPlan = 'assistive';
    response += "Based on what you've described, it sounds like you're experiencing pain or discomfort. I'd recommend starting with gentle, supported movements to manage symptoms and promote healing. The **Assistive Mode** on our glove can provide that support during your exercises.";
  }
  // Check for strength training indicators
  else if (keywords.resistive.some(keyword => lowerMessage.includes(keyword))) {
    suggestedPlan = 'resistive';
    response += "It sounds like you're looking to build strength! Progressive resistance training is key for developing grip strength and preventing future injuries. The **Resistive Mode** can help you gradually increase your hand strength.";
  }
  // Check for performance indicators
  else if (keywords.performance.some(keyword => lowerMessage.includes(keyword))) {
    suggestedPlan = 'performance';
    response += "For return-to-activity scenarios, you'll want support that adapts in real-time. The **Performance Assist Mode** provides dynamic assistance during your sport or activity.";
  }
  else {
    response += "To give you the best guidance, I'd like to understand:\n\n• Where specifically do you feel discomfort?\n• When did the symptoms begin?\n• What activities make it worse or better?\n• What are your rehabilitation goals?";
  }

  return { response, suggestedPlan };
}

