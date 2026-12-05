import { useState } from "react";
import "./App.css";

const CUES = [
  { id: "arrest", label: 'Threatening "Digital Arrest" or Warrant' },
  { id: "authority", label: "Claiming to be CBI / Police / Customs / TRAI" },
  { id: "secrecy", label: 'Saying "Do NOT hang up or tell family"' },
  { id: "money", label: 'Demanding money for "RBI / Court verification"' },
  { id: "video", label: "Forcing WhatsApp / Skype video call" },
  { id: "parcel", label: "Aadhaar or parcel linked to drugs / fraud" }
];

const DEMOS = {
  cbi: {
    label: "Demo 1: Fake CBI Digital Arrest",
    cues: ["arrest", "authority", "secrecy", "money", "video"],
    text: "Caller in police uniform on WhatsApp video says he is from CBI Delhi. He showed an arrest warrant with my name, told me NOT to hang up or inform my family, and demanded Rs 1,50,000 transferred to an 'RBI safe custody account' to clear my name."
  },
  parcel: {
    label: "Demo 2: Customs Drug Parcel Threat",
    cues: ["authority", "parcel", "video"],
    text: "Automated call said my FedEx parcel to Taiwan contained illegal drugs and 5 fake passports linked to my Aadhaar. They connected me to 'Narcotics Police' on Skype who asked for my bank balance and Aadhaar photo."
  },
  trai: {
    label: "Demo 3: TRAI SIM Block + Secrecy",
    cues: ["authority", "secrecy", "arrest"],
    text: "Caller claimed to be from TRAI saying all my mobile numbers will be disconnected in 2 hours because an FIR is filed against my ID in Mumbai, and asked me to lock my room door for an online police statement."
  },
  safe: {
    label: "Demo 4: Normal Bank Reminder (Safe)",
    cues: [],
    text: "SMS from my bank reminding me that my credit card bill of Rs 4,250 is due on the 15th. No phone number to call, no threats, and asks me to pay via my official banking app."
  }
};

const OFFICIAL_FACTS = [
  "There is NO 'Digital Arrest' under Indian law (Ministry of Home Affairs / I4C Advisory).",
  "Real Police, CBI, ED, RBI, TRAI & Courts NEVER interrogate or arrest citizens on WhatsApp or Skype.",
  "No government agency ever asks you to transfer money to a 'safe' or 'verification' bank account."
];

function analyzeLocally(text, cueIds) {
  const cues = new Set(cueIds);
  const lower = text.toLowerCase();
  const tactics = [];
  let score = cues.size * 25;

  const patterns = [
    {
      test: /digital arrest|warrant|cbi|crime branch|ed |enforcement directorate|narcotics|customs|police|fir|supreme court|judge|dcp|ips/,
      cue: "authority",
      label: "Fake Authority Impersonation: Fraudsters use studio police sets, fake uniforms, and forged court logos to induce panic."
    },
    {
      test: /do not hang up|don't hang up|secret|tell anyone|tell your family|lock the door|stay on video|skype|whatsapp video/,
      cue: "secrecy",
      label: "Isolation & Secrecy Lock: Keeping you on video and away from family prevents anyone from breaking the illusion."
    },
    {
      test: /transfer|rbi|verification|safe custody|account|upi|rs\.?|rupees|pay|deposit|balance|freeze/,
      cue: "money",
      label: "Financial Extortion Hook: Demanding money to 'prove innocence' is 100% extortion—never a legal procedure."
    },
    {
      test: /fedex|parcel|drugs|aadhaar|trai|disconnect|sim|money laundering/,
      cue: "parcel",
      label: "Manufactured Crisis Trigger: Using fake courier or SIM disconnection stories to bypass logical thinking."
    }
  ];

  patterns.forEach((p) => {
    if (p.test.test(lower) || cues.has(p.cue) || (p.cue === "authority" && cues.has("arrest"))) {
      score += 25;
      if (!tactics.includes(p.label)) tactics.push(p.label);
    }
  });

  if (cues.has("video") && !tactics.some((t) => t.includes("Isolation"))) {
    tactics.push("Video Surveillance Trap: Fraudsters force continuous video calls to intimidate victims into compliance.");
  }

  if (score >= 45) {
    return {
      level: "danger",
      badge: "CRITICAL SCAM HOOK DETECTED",
      title: "STOP! Hang Up Immediately — This Is a Fake Arrest Scam",
      summary: "You are being targeted by an organized cyber-extortion script. You have committed no crime, and hanging up carries zero legal penalty.",
      tactics: tactics.length ? tactics : ["High-pressure fear and urgency tactics designed to force rushed decisions."],
      facts: OFFICIAL_FACTS,
      script: '"I do not discuss legal matters over phone or video calls. Send an official written notice to my address. I am disconnecting now."'
    };
  }

  if (score > 0 || /urgent|otp|kyc|block|link|click/.test(lower)) {
    return {
      level: "warn",
      badge: "HIGH CAUTION — VERIFY FIRST",
      title: "Do Not Share Details or Pay Until Independently Verified",
      summary: "This message or call shows warning signs of social engineering. Never use phone numbers or links given by the caller.",
      tactics: tactics.length ? tactics : ["Urgency pressure designed to make you act before checking with family or your bank."],
      facts: [
        "Always hang up and dial the official number printed on the back of your bank card or government website.",
        "Never share OTPs, Aadhaar/PAN photos, or screen-sharing access (AnyDesk/TeamViewer)."
      ],
      script: '"I will verify this directly through official channels. Goodbye."'
    };
  }

  return {
    level: "safe",
    badge: "NO COERCION HOOK DETECTED",
    title: "No Active Arrest or Extortion Pressure Found",
    summary: "This input does not contain typical Digital Arrest, secrecy, or urgent transfer threats. Still, never share OTPs or PINs with anyone.",
    tactics: ["No threat of arrest, secrecy lock, or forced money transfer detected in the text provided."],
    facts: [
      "Even on routine reminders, always open your official bank app directly instead of clicking links.",
      "If a caller later demands secrecy or money, hang up immediately and call 1930."
    ],
    script: '"Thank you for the information. I will check this directly on my official app."'
  };
}

export default function App() {
  const [selectedCues, setSelectedCues] = useState([]);
  const [callerInput, setCallerInput] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState("");

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };

  const toggleCue = (id) => {
    setSelectedCues((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const speakGuidance = (message) => {
    if (!("speechSynthesis" in window)) {
      notify("Voice readout not supported on this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(message);
    utter.lang = "en-IN";
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  };

  const runAnalysis = async (overrideText = callerInput, overrideCues = selectedCues) => {
    const trimmed = overrideText.trim();
    if (!trimmed && overrideCues.length === 0) {
      notify("Tap at least one button or enter what the caller said.");
      return;
    }

    setLoading(true);
    let evaluated = analyzeLocally(trimmed, overrideCues);

    if (apiKey.trim()) {
      try {
        const prompt = `You are ArrestShield, an emergency anti-scam co-pilot in India protecting elderly and non-tech-savvy users from Stage 02 ("The Hook") Digital Arrest and fake Police/CBI scams.
Selected panic cues: ${overrideCues.join(", ") || "none"}
Caller statement: "${trimmed || "User selected panic cues only."}"
Respond strictly as JSON with keys: "level" ("danger"|"warn"|"safe"), "badge", "title", "summary", "tactics" (array of 2-3 strings), "script" (1 short hang-up sentence).`;

        const res = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": apiKey.trim()
            },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { responseMimeType: "application/json" }
            })
          }
        );

        if (res.ok) {
          const data = await res.json();
          const parsed = JSON.parse(data.candidates?.[0]?.content?.parts?.[0]?.text || "{}");
          evaluated = { ...evaluated, ...parsed, facts: evaluated.facts };
        }
      } catch {
        // Fallback to deterministic engine silently
      }
    }

    setResult(evaluated);
    setLoading(false);
  };

  const loadDemo = (key) => {
    const demo = DEMOS[key];
    setSelectedCues(demo.cues);
    setCallerInput(demo.text);
    runAnalysis(demo.text, demo.cues);
  };

  const resetAll = () => {
    setSelectedCues([]);
    setCallerInput("");
    setResult(null);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  };

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="shield-icon">!</div>
            <div>
              <h1>ArrestShield</h1>
              <p>Real-Time &ldquo;Digital Arrest&rdquo; &amp; Fake Police / CBI Co-Pilot</p>
            </div>
          </div>
          <div className="stage-pill">STAGE 02: BREAKING THE HOOK</div>
        </div>
      </header>

      <main className="container">
        <div className="reassure-banner">
          <div>
            <strong>Take a deep breath. You are NOT under arrest.</strong>
            <span>
              Under Indian law, Police, CBI, ED, RBI &amp; Courts NEVER conduct video-call arrests or demand money over a call.
            </span>
          </div>
          <button
            type="button"
            className="btn-secondary"
            onClick={() =>
              speakGuidance(
                "Take a deep breath. You are not under arrest. Indian police, CBI, and courts never conduct video call arrests or ask for money on the phone. Hang up immediately."
              )
            }
          >
            Read Aloud
          </button>
        </div>

        <section className="card">
          <h2 className="step-title">1. Tap what the caller is doing right now</h2>
          <p className="step-sub">Select any pressure tactics you are hearing on the phone or video call:</p>
          <div className="cue-grid">
            {CUES.map((cue) => {
              const active = selectedCues.includes(cue.id);
              return (
                <button
                  key={cue.id}
                  type="button"
                  className={`cue-btn ${active ? "active" : ""}`}
                  onClick={() => toggleCue(cue.id)}
                >
                  <span className="cue-check">{active ? "✓" : ""}</span>
                  <span>{cue.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="card">
          <h2 className="step-title">2. Or paste / type what they said (or try a 1-click example)</h2>
          <p className="step-sub">Test realistic Indian scam scenarios or type the caller&apos;s words:</p>

          <div className="demo-row">
            {Object.entries(DEMOS).map(([key, demo]) => (
              <button key={key} type="button" className="demo-chip" onClick={() => loadDemo(key)}>
                {demo.label}
              </button>
            ))}
          </div>

          <textarea
            value={callerInput}
            onChange={(e) => setCallerInput(e.target.value)}
            placeholder="Example: Caller says he is DCP from Mumbai Crime Branch, my Aadhaar is linked to a money laundering parcel, and I must stay on Skype video call without telling my son and transfer Rs 85,000 to an RBI verification account..."
          />

          <div className="action-bar">
            <button type="button" className="btn-primary" disabled={loading} onClick={() => runAnalysis()}>
              {loading ? "Analyzing Threat..." : "Check Caller & Protect Me Now"}
            </button>
            <button type="button" className="btn-secondary" onClick={resetAll}>
              Clear
            </button>
          </div>

          <details className="api-drawer">
            <summary>Optional: Connect Live Gemini API Key (Works offline without key)</summary>
            <div className="api-row">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Paste Gemini API Key (AIza...) for live Gemini 2.5 Flash reasoning"
              />
            </div>
          </details>
        </section>

        {result && (
          <section className={`card result-card ${result.level}`} aria-live="polite">
            <div className="verdict-header">
              <div>
                <span className="verdict-badge">{result.badge}</span>
                <h2 className="verdict-title">{result.title}</h2>
              </div>
              <button
                type="button"
                className="btn-secondary"
                onClick={() =>
                  speakGuidance(`${result.title}. ${result.summary} Say this and hang up: ${result.script}`)
                }
              >
                Listen to Guidance
              </button>
            </div>

            <p style={{ margin: 0, fontSize: "1.03rem", fontWeight: 600 }}>{result.summary}</p>

            <div className="grid-2">
              <div className="sub-box">
                <h3>Psychological Hook Exposed</h3>
                <ul>
                  {result.tactics.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
              <div className="sub-box">
                <h3>Official Indian Legal Reality</h3>
                <ul>
                  {result.facts.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="script-box">
              <h3>Say This &amp; Hang Up Immediately</h3>
              <p className="script-quote">{result.script}</p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  navigator.clipboard.writeText(result.script);
                  notify("Hang-up script copied!");
                }}
              >
                Copy Hang-Up Script
              </button>
            </div>

            <div className="sos-grid">
              <a className="sos-btn sos-call" href="tel:1930">
                Call 1930 (Cyber Helpline)
              </a>
              <a className="sos-btn sos-police" href="tel:112">
                Call 112 (Police Emergency)
              </a>
              <button
                type="button"
                className="sos-btn sos-family"
                onClick={() => {
                  navigator.clipboard.writeText(
                    "EMERGENCY HELP: Someone claiming to be Police/CBI/Government is pressuring me on a call right now. ArrestShield flagged this as a Digital Arrest scam. I am hanging up and calling you immediately to verify."
                  );
                  notify("Family SOS alert copied — paste into WhatsApp/SMS!");
                }}
              >
                Copy Family SOS Alert
              </button>
              <a className="sos-btn sos-portal" href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer">
                cybercrime.gov.in
              </a>
            </div>
          </section>
        )}
      </main>

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
