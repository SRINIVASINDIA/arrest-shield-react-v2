# ArrestShield — Real-Time "Digital Arrest" & Fake Police/CBI Co-Pilot

Built solo for **PromptWars x Quad Bengaluru (Fraud Shield: Fighting AI-Powered Scams)** — Hack2Skill | Google for Developers | Quad AI.

## Problem & Stage Chosen
* **Scam Cycle Stage:** **Stage 02 — The Hook** (psychological coercion, fake authority uniforms/logos, isolation/secrecy demands, and artificial urgency).
* **Specific Scam Vector:** **Digital Arrest & Fake Police / CBI / TRAI / Customs Extortion Calls** in India.
* **Target Users:** Elderly parents, first-time smartphone users, students, and job seekers who are scared, rushed, and under live call pressure.

## How ArrestShield Stops the Scam Before Any Money Moves
1. **Zero-Friction Panic Breaker UI:** Large, high-contrast 1-tap coercion cue buttons designed for someone actively panicking on a call—no login, no complex forms.
2. **Hybrid AI + Instant Safety Engine:** Evaluates caller tactics via **Gemini 2.5 Flash** (`generateContent`) with a deterministic client-side legal & behavioral fallback engine so protection works instantaneously with zero latency or API failure risk.
3. **Psychological Hook & Legal Reality Exposure:** Exposes specific manipulation traps (*Authority Spoofing*, *Secrecy Lock*, *Fake RBI/Court Verification Accounts*) alongside verified Ministry of Home Affairs (I4C) facts confirming that **no "Digital Arrest" exists under Indian law**.
4. **Accessibility & Action Circuit-Breakers:** Includes **Read Aloud** voice guidance (`en-IN` Web Speech API) for elderly users, a **1-Tap Safe Hang-Up Script**, a **Family SOS Alert** generator, and direct **1930 National Cyber Crime Helpline** / **112** emergency triggers.

## Tech Stack
* React 18 + Vite
* Google Gemini API (`gemini-2.5-flash`) + Deterministic Behavioral Rule Engine
* Web Speech API (`speechSynthesis`) for audio accessibility
