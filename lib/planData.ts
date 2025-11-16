import { TrainingPlan } from '@/types';

export const trainingPlans: TrainingPlan[] = [
  {
    id: 'resistive',
    name: 'Resistive Mode',
    tagline: 'Strength Training',
    purpose: 'Builds grip strength by providing adjustable resistance during hand and finger flexion.',
    primaryMuscles: 'Flexor Digitorum Profundus/Superficialis (FDP/FDS), Flexor Pollicis Longus (FPL), wrist flexors/extensors, intrinsic hand muscles.',
    useCases: 'Off-season strength building, injury prevention, and return-to-play prep for climbers, lifters, racquet athletes.',
    trainingPlan: `**8-Week Progressive Resistance Protocol**

**WEEK 1-2: Foundation**
*Build baseline strength and motor control*

Monday/Wednesday/Friday:
• Warm-up: 5 min tendon glides, wrist circles
• Grip squeezes: 3 sets × 12 reps at 40% resistance
  - 2-sec squeeze, 2-sec hold, 2-sec release
• Individual finger training: 2 sets × 10 reps each
• Cool-down: 3 min stretching

Tuesday/Thursday (Recovery):
• Light putty work: 10 min
• Tendon gliding: 3 sets × 10 reps

**WEEK 3-4: Strength Development**
*Increase intensity and volume*

Training Days (3×/week):
• Maximal grip holds: 4 sets × 8 reps at 70% max
• Pinch grip variations: 3 sets × 10 reps
• Wrist resistance: 3 sets × 12 reps
• Eccentric training: 3 sets × 8 (3-sec lowering)

**WEEK 5-6: Peak Strength**
*Focus on maximum force production*

Monday (Heavy): 5 sets × 6 reps at 85% max
Wednesday (Volume): 4 sets × 15 reps at 60% max
Friday (Power): 5 sets × 8 explosive reps

**WEEK 7-8: Sport Transfer**
*Apply to specific activities*

• Sport-specific grip patterns
• Dynamic resistance changes
• Plyometric training
• Testing and reassessment

**SPORT-SPECIFIC PROTOCOLS:**

**FOR BASKETBALL:**
• Ball handling grip: 4 sets × 12 explosive reps at 70%
• Shooting grip stability: 3 sets × 15 reps at 60%
• Rebounding grip: 5 sets × 8 reps at 80% (power focus)
• Dribbling endurance: 3 sets × 30-sec max reps at 50%

**FOR FOOTBALL:**
• Ball security grip: 5 sets × 6 reps at 85% (RB/WR)
• Blocking hand strength: 5 sets × 5 heavy reps at 90% (OL/DL)
• QB grip control: 4 sets × 12 reps with rotation at 65%
• Catching grip: 4 sets × 10 explosive reps at 70%

**PROGRESSION CRITERIA:**
✓ Week 2: Complete all sets without form breakdown
✓ Week 4: 15% strength increase from baseline
✓ Week 6: Demonstrate power improvements
✓ Week 8: 25-35% total strength gains

**Recovery:**
• Post-session: 5 min contrast therapy
• Nightly: Finger stretches, 3 × 30-sec
• Nutrition: 0.8g protein/lb bodyweight`,
    featuresNeeded: 'Adjustable resistance, force feedback, rep/set tracking, auto-progression.',
    signal: {
      mode: 'Resistive Mode',
      intensity: 3,
      pattern: 'progressive_resistance'
    }
  },
  {
    id: 'assistive',
    name: 'Assistive Mode',
    tagline: 'Rehabilitation & Tendon Support',
    purpose: 'Supports hand movement for swelling, pain, or stiffness; enables safe early motion.',
    primaryMuscles: 'Targets APL, EPB, ECR, ECU, FDP, FDS.',
    useCases: 'Early rehab, tendon pain management, swelling control, restoring range of motion.',
    trainingPlan: `**6-Week Rehabilitation Protocol**

**WEEK 1-2: Pain Management**
*Goal: Reduce inflammation, maintain mobility*

Days 1-3 (Acute):
• Morning (15 min):
  - Gentle tendon gliding: 5 sets × 6 reps
  - Glove-assisted flexion: 3 sets × 8 reps at 70% assist
  - Ice after: 10 min

• Evening (10 min):
  - Active-assisted ROM: 2 sets × 10 reps
  - Fist progression: hook → full → straight

Days 4-7 (Subacute):
• Increase to 3 sessions daily
• Reduce assistance to 60%
• Add 3-sec holds at mid-range

**WEEK 3-4: Tissue Remodeling**
*Build tendon tolerance*

Monday/Wednesday/Friday/Saturday:
• Eccentric protocol: 4 sets × 8 reps (5-sec lowering)
• Assistance level: 40%
• Light putty work: 10 min
• Progressive resistance: 20-30% max

**WEEK 5-6: Return to Function**
*Bridge to independence*

Week 5:
• Reduce assistance to 25% → 15%
• Increase resistance to 40%
• Sport-specific training begins

Week 6:
• Minimal assist (10%)
• Resistance: 50% max
• Activity simulation
• Graduated return

**CONDITION-SPECIFIC PROTOCOLS:**

**TENDONITIS (De Quervain's/Trigger Finger):**
• 3× daily gentle gliding
• 50% assist for pain control
• Avoid aggravating movements
• Ice after each session
• 6-8 weeks typical recovery

**CARPAL TUNNEL:**
• Nerve gliding exercises: 3 sets × 10
• Nighttime splinting
• Ergonomic modifications
• 40% assist for comfort
• Progress based on numbness reduction

**POST-SURGICAL (Tendon Repair):**
• Phase 1 (Weeks 0-3): Passive only, 70% assist
• Phase 2 (Weeks 3-6): Active-assisted, 50% assist
• Phase 3 (Weeks 6-8): Light resistance, 30% assist
• Phase 4 (Weeks 8-12): Progressive loading

**FRACTURE REHAB:**
• Post-immobilization: Start Week 3-4 protocol
• Gentle ROM emphasis
• Minimal resistance until healed
• Gradual progression over 8-12 weeks

**PROGRESSION SIGNS:**
✓ Pain ≤3/10 during exercises
✓ No morning stiffness increase
✓ 50% ROM improvement by week 4
✓ Independent function by week 6`,
    featuresNeeded: 'Variable assistance, pain-responsive scaling, passive extension support, intention detection.',
    signal: {
      mode: 'Assistive Mode',
      intensity: 2,
      pattern: 'adaptive_support'
    }
  },
  {
    id: 'performance',
    name: 'Performance Assist Mode',
    tagline: 'In-Game Use',
    purpose: 'Real-time grip support during gameplay for athletes returning from injury.',
    primaryMuscles: 'Full-hand muscle engagement with dynamic support.',
    useCases: 'Return-to-play scenarios, in-game tendon/nerve support, post-injury maintenance.',
    trainingPlan: `**4-Week Return-to-Performance**

**WEEK 1-2: Preparation**
*Build activity tolerance*

Week 1 - Practice Days:
• Pre-practice (15 min):
  - Dynamic warm-up with 30% assist
  - Sport-specific patterns: 3 sets × 10
  - Neural activation: 3 × 20 pulses

• During Practice:
  - Adaptive assist: 40-60% based on fatigue
  - Real-time adjustment every 10-15 min
  - Support scales with load

• Post-practice:
  - Assisted cool-down: 5 min
  - Eccentric control: 3 sets × 8
  - Ice + compression: 15 min

Week 2:
• Increase practice duration to 75-85%
• Assistance range: 30-50%
• Add power movements

**WEEK 3-4: Competition Integration**
*Full participation with strategic support*

Game-Day Protocol:
• Pre-Game (90 min before):
  - Graduated warm-up: 40% → 20% assist
  - Sport-specific prep
  - Mental rehearsal

• During Competition:
  - Baseline: 25% assist
  - Fatigue scaling: 25% → 45%
  - Critical moments: Spike to 60%

• Post-Game:
  - 20 min recovery protocol
  - Active cool-down with support
  - Ice + elevation

**ACTIVITY-SPECIFIC SETTINGS:**

**BASKETBALL:**
• Ball handling: 20-25% baseline for control
• Shooting: 15-20% assist for stability
• Rebounding: 30-40% for power grabs
• Defensive positioning: 25% for hand fighting
• Duration: Start 40%, reduce to 20% as game progresses

**FOOTBALL:**
**Offensive Players (QB/RB/WR/TE):**
• Ball security: 25-35% baseline for grip
• Catching: 30% assist on contact
• Blocking: 35-40% for hand placement
• Throwing (QB): 20% wind-up, 25% release

**Defensive Players (DB/LB/DL):**
• Tackling: 30-35% for grip strength
• Hand fighting: 35-40% sustained
• Ball stripping: 25-30% explosive movements
• Pass rush: 40% for power moves

**Linemen (OL/DL):**
• Hand placement: 35-40% for initial contact
• Sustained blocking: 30% throughout play
• Bull rush: 45% for maximum power
• Rip/swim moves: 25-30% with technique

**PERFORMANCE MONITORING:**
Track weekly:
• Grip endurance (time to fatigue)
• Peak force output
• Accuracy/precision metrics
• Subjective confidence (1-10)
• Pain levels (pre/during/post)

**SAFETY RULES:**
• Rest if pain >3/10
• Increase assist 10% if compensating
• Reduce volume 30% if next-day stiffness
• Weekly grip test (maintain 85%+ baseline)`,
    featuresNeeded: 'Lightweight design, rapid adjustability, seamless resistive-assistive transitions.',
    evidence: 'Research-backed improvement in real-world task performance and grip stability.',
    signal: {
      mode: 'Performance Assist Mode',
      intensity: 4,
      pattern: 'dynamic_hybrid'
    }
  }
];

export const getPlanById = (id: string): TrainingPlan | undefined => {
  return trainingPlans.find(plan => plan.id === id);
};

export const getPlanByName = (name: string): TrainingPlan | undefined => {
  return trainingPlans.find(plan => 
    plan.name.toLowerCase().includes(name.toLowerCase())
  );
};
