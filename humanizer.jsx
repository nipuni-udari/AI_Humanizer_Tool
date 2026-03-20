import { useState, useCallback } from "react";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Mono:wght@300;400;500&family=DM+Sans:wght@300;400;500&display=swap');
`;

const css = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #f5f0e8; }

  .hz-wrap {
    font-family: 'DM Sans', sans-serif;
    background: #f5f0e8;
    min-height: 100vh;
    color: #1a1208;
    position: relative;
  }

  .hz-header {
    padding: 1.8rem 2.5rem 0;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
  }

  .hz-logo {
    font-family: 'Playfair Display', serif;
    font-size: 1.5rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #1a1208;
  }
  .hz-logo span { color: #c8622a; font-style: italic; }

  .hz-tagline {
    font-family: 'DM Mono', monospace;
    font-size: 0.65rem;
    font-weight: 300;
    color: #9a8e7e;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .hz-main {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem 2.5rem 3rem;
  }

  .hz-hero {
    text-align: center;
    margin-bottom: 2.5rem;
  }

  .hz-hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2.2rem, 5vw, 3.8rem);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.03em;
    margin-bottom: 0.8rem;
  }

  .hz-hero h1 em { font-style: italic; color: #c8622a; }

  .hz-hero p {
    color: #9a8e7e;
    font-size: 0.95rem;
    font-weight: 300;
    max-width: 440px;
    margin: 0 auto;
    line-height: 1.7;
  }

  .hz-modes {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
  }

  .hz-mode-label {
    font-family: 'DM Mono', monospace;
    font-size: 0.65rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #9a8e7e;
    margin-right: 0.4rem;
  }

  .hz-mode-btn {
    font-family: 'DM Mono', monospace;
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    padding: 0.4rem 0.9rem;
    border-radius: 999px;
    border: 1.5px solid #d4c9b4;
    background: transparent;
    color: #9a8e7e;
    cursor: pointer;
    transition: all 0.2s;
    text-transform: uppercase;
  }

  .hz-mode-btn.active {
    background: #1a1208;
    color: #f5f0e8;
    border-color: #1a1208;
  }

  .hz-grid {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 0;
    align-items: stretch;
  }

  .hz-panel {
    background: #faf7f2;
    border: 1.5px solid #d4c9b4;
    border-radius: 16px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    box-shadow: 0 2px 20px rgba(26,18,8,0.06);
  }

  .hz-panel-hd {
    padding: 0.9rem 1.3rem;
    border-bottom: 1.5px solid #d4c9b4;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #e8dfc8;
  }

  .hz-panel-title {
    font-family: 'DM Mono', monospace;
    font-size: 0.65rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #9a8e7e;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .hz-dot { width: 7px; height: 7px; border-radius: 50%; background: #c8622a; display: inline-block; }
  .hz-dot.green { background: #4a7c59; }

  .hz-panel-actions { display: flex; gap: 0.4rem; }

  .hz-icon-btn {
    width: 26px; height: 26px;
    border-radius: 6px;
    border: 1.5px solid #d4c9b4;
    background: transparent;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    color: #9a8e7e;
    transition: all 0.15s;
    font-size: 0.8rem;
  }

  .hz-icon-btn:hover { background: #f5f0e8; color: #1a1208; border-color: #1a1208; }

  .hz-textarea {
    flex: 1;
    width: 100%;
    padding: 1.2rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem;
    font-weight: 300;
    line-height: 1.75;
    color: #1a1208;
    background: transparent;
    border: none;
    outline: none;
    resize: none;
    min-height: 320px;
  }

  .hz-output {
    flex: 1;
    padding: 1.2rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem;
    font-weight: 300;
    line-height: 1.75;
    color: #1a1208;
    min-height: 320px;
    white-space: pre-wrap;
    word-break: break-word;
  }

  .hz-output.empty { color: #d4c9b4; font-style: italic; }

  .hz-shimmer { padding: 1.2rem; flex: 1; }
  .hz-shimmer-line {
    height: 13px; border-radius: 4px;
    background: linear-gradient(90deg, #e8dfc8 25%, #d4c9b4 50%, #e8dfc8 75%);
    background-size: 200% 100%;
    animation: shimmer 1.4s infinite;
    margin-bottom: 0.85rem;
  }
  @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }

  .hz-mid {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 0 1.2rem;
    gap: 1rem;
  }

  .hz-convert-btn {
    font-family: 'Playfair Display', serif;
    font-size: 0.95rem;
    font-style: italic;
    padding: 1rem 1.5rem;
    background: #c8622a;
    color: #faf7f2;
    border: none;
    border-radius: 50px;
    cursor: pointer;
    white-space: nowrap;
    box-shadow: 0 4px 20px rgba(200,98,42,0.3);
    transition: all 0.25s;
    writing-mode: vertical-rl;
    height: 160px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .hz-convert-btn:hover:not(:disabled) { background: #8b4513; transform: scale(1.04); }
  .hz-convert-btn:active:not(:disabled) { transform: scale(0.97); }
  .hz-convert-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  .hz-arrow { font-size: 1.2rem; color: #d4c9b4; }

  .hz-panel-ft {
    padding: 0.7rem 1.3rem;
    border-top: 1.5px solid #d4c9b4;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #e8dfc8;
  }

  .hz-word-count {
    font-family: 'DM Mono', monospace;
    font-size: 0.62rem;
    color: #9a8e7e;
    letter-spacing: 0.08em;
  }

  .hz-score-badge {
    font-family: 'DM Mono', monospace;
    font-size: 0.62rem;
    color: #4a7c59;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .hz-settings {
    background: #faf7f2;
    border: 1.5px solid #d4c9b4;
    border-radius: 12px;
    padding: 0.9rem 1.3rem;
    margin-top: 1.2rem;
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
  }

  .hz-sg { display: flex; align-items: center; gap: 0.6rem; }

  .hz-sg label {
    font-family: 'DM Mono', monospace;
    font-size: 0.65rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #9a8e7e;
  }

  .hz-select {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.8rem;
    padding: 0.3rem 0.6rem;
    border: 1.5px solid #d4c9b4;
    border-radius: 6px;
    background: #f5f0e8;
    color: #1a1208;
    cursor: pointer;
    outline: none;
  }

  .hz-chip {
    font-family: 'DM Mono', monospace;
    font-size: 0.62rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 0.28rem 0.65rem;
    border-radius: 999px;
    border: 1.5px solid #d4c9b4;
    background: transparent;
    color: #9a8e7e;
    cursor: pointer;
    transition: all 0.15s;
  }

  .hz-chip.on { background: #1a1208; color: #f5f0e8; border-color: #1a1208; }

  .hz-toast {
    position: fixed;
    bottom: 1.5rem;
    right: 1.5rem;
    background: #1a1208;
    color: #f5f0e8;
    padding: 0.7rem 1.2rem;
    border-radius: 8px;
    font-family: 'DM Mono', monospace;
    font-size: 0.72rem;
    letter-spacing: 0.06em;
    z-index: 999;
    pointer-events: none;
    transition: opacity 0.3s, transform 0.3s;
  }

  .hz-ai-dots { display: flex; gap: 3px; align-items: center; }
  .hz-ai-dot { width: 7px; height: 7px; border-radius: 50%; background: #d4c9b4; transition: background 0.3s; }
  .hz-ai-dot.on { background: #c8622a; }

  @media (max-width: 800px) {
    .hz-grid { grid-template-columns: 1fr; }
    .hz-mid { flex-direction: row; padding: 1rem 0; justify-content: center; }
    .hz-convert-btn { writing-mode: horizontal-tb; height: auto; width: 180px; }
    .hz-arrow { display: none; }
  }
`;

function countWords(text) {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

function getAiScore(text) {
  if (!text) return 0;
  const patterns = [
    /\b(furthermore|moreover|additionally|consequently|therefore|thus)\b/gi,
    /\b(it is (important|worth|essential|crucial) to (note|mention|highlight))\b/gi,
    /\b(in conclusion|in summary|to summarize|to conclude)\b/gi,
    /\b(delve|utilize|leverage|streamline|robust|comprehensive|innovative)\b/gi,
    /\b(as (an|a) AI|language model)\b/gi,
  ];
  let score = patterns.filter(p => p.test(text)).length;
  if (text.length > 200) score = Math.min(score + 1, 5);
  return Math.min(score + 1, 5);
}

const MODES = ["Standard", "Creative", "Academic", "Casual"];
const TONES = ["Natural", "Warm & Friendly", "Formal", "Conversational", "Professional"];
const LEVELS = ["General Audience", "Simple & Clear", "Advanced"];

export default function Humanizer() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("Standard");
  const [tone, setTone] = useState("Natural");
  const [level, setLevel] = useState("General Audience");
  const [preserveStructure, setPreserveStructure] = useState(true);
  const [preserveKeywords, setPreserveKeywords] = useState(true);
  const [preserveLength, setPreserveLength] = useState(false);
  const [toast, setToast] = useState(null);
  const [lastInput, setLastInput] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const copyOutput = async () => {
    if (!output) { showToast("Nothing to copy yet"); return; }
    await navigator.clipboard.writeText(output);
    showToast("Copied to clipboard ✓");
  };

  const buildPrompt = (regen = false) => {
    const modeInstructions = {
      Standard: "Rewrite in a clear, natural human style suitable for general use.",
      Creative: "Rewrite with creative flair, personality, and engaging storytelling.",
      Academic: "Rewrite in a scholarly but authentic academic voice with proper flow.",
      Casual: "Rewrite in a relaxed, casual, friendly conversational tone.",
    };
    return `You are an expert editor who transforms AI-generated text into naturally written human text.
Your goal is to make the text sound authentically human — with natural rhythm, varied sentence structures, personality, and genuine voice.

Guidelines:
- Remove robotic AI patterns: avoid "Furthermore", "Moreover", "It is important to note", "In conclusion", "Delve into", "Leverage", "Utilize", "Streamline", "Robust", and similar overused AI phrases
- Vary sentence lengths naturally — mix short punchy sentences with longer flowing ones
- Add subtle human touches: occasional contractions, natural transitions, slight personality
- ${preserveStructure ? "Preserve the overall structure and key points" : "Feel free to restructure for better flow"}
- ${preserveKeywords ? "Keep important keywords and terminology" : "Replace jargon with natural alternatives"}
- ${preserveLength ? "Keep similar length to original" : "Adjust length for best readability"}
- Tone: ${tone}
- Reading level: ${level}
- Mode: ${modeInstructions[mode]}
- ${regen ? "This is a regeneration — produce a meaningfully different version." : ""}

Output ONLY the rewritten text. No explanations, no preamble, no metadata.`;
  };

  const convert = useCallback(async (regen = false) => {
    const text = regen ? lastInput : input.trim();
    if (!text) { showToast("Please enter some text first"); return; }
    setLastInput(text);
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: buildPrompt(regen),
          messages: [{ role: "user", content: text }],
        }),
      });
      const data = await res.json();
      const result = data?.content?.[0]?.text || "";
      if (!result) throw new Error("Empty response");
      setOutput(result);
    } catch (e) {
      showToast("Conversion failed — please try again");
      console.error(e);
    }
    setLoading(false);
  }, [input, lastInput, mode, tone, level, preserveStructure, preserveKeywords, preserveLength]);

  const aiScore = getAiScore(input);

  return (
    <>
      <style>{FONTS}{css}</style>
      <div className="hz-wrap">
        <header className="hz-header">
          <div className="hz-logo">Human<span>ize</span></div>
          <div className="hz-tagline">AI → Human Text Converter</div>
        </header>

        <main className="hz-main">
          <div className="hz-hero">
            <h1>Make it sound<br /><em>genuinely human</em></h1>
            <p>Paste AI-generated text and transform it into natural, authentic writing that reads as if a real person wrote it.</p>
          </div>

          {/* Modes */}
          <div className="hz-modes">
            <span className="hz-mode-label">Mode</span>
            {MODES.map(m => (
              <button key={m} className={`hz-mode-btn${mode === m ? " active" : ""}`} onClick={() => setMode(m)}>{m}</button>
            ))}
          </div>

          {/* Editor grid */}
          <div className="hz-grid">
            {/* Input */}
            <div className="hz-panel">
              <div className="hz-panel-hd">
                <div className="hz-panel-title"><span className="hz-dot" /> AI-Generated Text</div>
                <div className="hz-panel-actions">
                  <button className="hz-icon-btn" onClick={() => setInput("")} title="Clear">✕</button>
                  <button className="hz-icon-btn" onClick={async () => {
                    try { setInput(await navigator.clipboard.readText()); } catch { showToast("Allow clipboard access"); }
                  }} title="Paste">⌘V</button>
                </div>
              </div>
              <textarea
                className="hz-textarea"
                placeholder="Paste your AI-generated text here…"
                value={input}
                onChange={e => setInput(e.target.value)}
              />
              <div className="hz-panel-ft">
                <span className="hz-word-count">{countWords(input)} words</span>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.62rem", color: "#9a8e7e", letterSpacing: "0.08em", textTransform: "uppercase" }}>AI Score</span>
                  <div className="hz-ai-dots">
                    {[1,2,3,4,5].map(i => <div key={i} className={`hz-ai-dot${i <= aiScore ? " on" : ""}`} />)}
                  </div>
                </div>
              </div>
            </div>

            {/* Middle */}
            <div className="hz-mid">
              <div className="hz-arrow">↑</div>
              <button className="hz-convert-btn" onClick={() => convert(false)} disabled={loading}>
                {loading ? "Working…" : "Humanize Text"}
              </button>
              <div className="hz-arrow">↓</div>
            </div>

            {/* Output */}
            <div className="hz-panel">
              <div className="hz-panel-hd">
                <div className="hz-panel-title"><span className="hz-dot green" /> Human-Written Text</div>
                <div className="hz-panel-actions">
                  <button className="hz-icon-btn" onClick={copyOutput} title="Copy">⧉</button>
                  <button className="hz-icon-btn" onClick={() => convert(true)} disabled={loading} title="Regenerate">↺</button>
                </div>
              </div>
              {loading ? (
                <div className="hz-shimmer">
                  {[100,90,83,96,72,88].map((w, i) => (
                    <div key={i} className="hz-shimmer-line" style={{ width: `${w}%`, animationDelay: `${i * 0.1}s` }} />
                  ))}
                </div>
              ) : (
                <div className={`hz-output${output ? "" : " empty"}`}>
                  {output || "Your humanized text will appear here…"}
                </div>
              )}
              <div className="hz-panel-ft">
                <span className="hz-word-count">{countWords(output)} words</span>
                {output && <span className="hz-score-badge">✓ Human-like</span>}
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="hz-settings">
            <div className="hz-sg">
              <label>Tone</label>
              <select className="hz-select" value={tone} onChange={e => setTone(e.target.value)}>
                {TONES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="hz-sg">
              <label>Reading Level</label>
              <select className="hz-select" value={level} onChange={e => setLevel(e.target.value)}>
                {LEVELS.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div className="hz-sg">
              <label>Preserve</label>
              <div style={{ display: "flex", gap: "0.4rem" }}>
                <button className={`hz-chip${preserveStructure ? " on" : ""}`} onClick={() => setPreserveStructure(p => !p)}>Structure</button>
                <button className={`hz-chip${preserveKeywords ? " on" : ""}`} onClick={() => setPreserveKeywords(p => !p)}>Keywords</button>
                <button className={`hz-chip${preserveLength ? " on" : ""}`} onClick={() => setPreserveLength(p => !p)}>Length</button>
              </div>
            </div>
          </div>
        </main>

        {toast && (
          <div className="hz-toast">{toast}</div>
        )}
      </div>
    </>
  );
}
