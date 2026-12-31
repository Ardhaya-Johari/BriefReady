import { useState } from "react";
import {
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  ClipboardList,
  Copy,
  RotateCcw,
  FileText,
  Loader2,
  ArrowRight,
} from "lucide-react";
import "./App.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

const example = `Hi, we need a modern website for our bakery. It should showcase our products and let customers place orders online. We want it ready soon. Our budget is ₹25,000.`;

export default function App() {
  const [message, setMessage] = useState("");
  const [data, setData] = useState(null);
  const [brief, setBrief] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("analysis");
  const [copied, setCopied] = useState(false);

  async function analyze() {
    if (message.trim().length < 5) {
      setError("Please enter a client request first.");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);
    setCopied(false);

    try {
      const response = await fetch(`${API}/api/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || "Something went wrong.");
      }

setData(result);
      setBrief(result.brief);
      setTab("analysis");
    } catch (err) {
      setError(err.message || "Cannot connect to the server.");
    } finally {
      setLoading(false);
    }
  }

function reset() {
    setMessage("");
    setData(null);
    setBrief("");
    setError("");
    setTab("analysis");
    setCopied(false);
  }

async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Copy failed. You can manually select the brief.");
    }
  }

  return (
  <div className="app">
      <header className="nav">
        <div className="brand">
          <div className="brand-icon">
            <FileText size={20} />
          </div>
          <span>brief<span className="brand-green">ready.</span></span>
        </div>

<div className="nav-right">
          <span className="live-dot" />
          AI-powered workspace
        </div>
      </header>

<main className="container">
        <section className="hero">
          <div className="eyebrow">
            <Sparkles size={15} />
            CLARITY BEFORE COMMITMENT
          </div>

<h1>
            Great projects start
            <br />
            with a <em>clear brief.</em>
          </h1>

<p>
            Turn vague client requests into structured, actionable
            project briefs. Know what’s confirmed, what’s missing,
            and what to ask before you start.
          </p>
        </section>

<section className="input-card">
          <div className="input-heading">
            <div>
              <span className="step-label">01 / INPUT</span>
              <h2>What does your client want?</h2>
            </div>

<button
              className="text-button"
              onClick={() => {
                setMessage(example);
                setData(null);
                setError("");
              }}
            >
              Try an example <ArrowUpRight size={16} />
            </button>
          </div>

<textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Paste the client’s message here...

Example: We need a modern website for our business. It should look professional and be ready soon."
            maxLength={8000}
          />

<div className="input-footer">
            <span>{message.length} / 8000 characters</span>

<div className="actions">
              {message && (
                <button className="reset-button" onClick={reset}>
                  <RotateCcw size={16} /> Reset
                </button>
              )}

<button
                className="primary-button"
                onClick={analyze}
                disabled={loading || message.trim().length < 5}
              >
                {loading ? (
                  <>
                    <Loader2 size={19} className="spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    Analyze brief <ArrowRight size={19} />
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

{loading && (
          <div className="loading-card">
            <Loader2 className="spin" size={34} />
            <h3>Finding clarity in the details...</h3>
            <p>
              Extracting requirements, verifying evidence and
              identifying missing decisions.
            </p>
          </div>
        )}

        {error && <div className="error-box">{error}</div>}

{data && (
          <section className="results">
            <div className="result-heading">
              <div>
                <span className="step-label">02 / REVIEW</span>
                <h2>{data.projectTitle}</h2>
                <p>{data.summary}</p>
              </div>
            </div>

<div className="stats">
              <div className="stat green">
                <CheckCircle2 size={21} />
                <strong>{data.confirmed.length}</strong>
                <span>Confirmed</span>
              </div>

<div className="stat amber">
                <AlertTriangle size={21} />
                <strong>{data.unclear.length}</strong>
                <span>Unclear</span>
              </div>

<div className="stat red">
                <HelpCircle size={21} />
                <strong>{data.missing.length}</strong>
                <span>Missing</span>
              </div>

<div className="stat blue">
                <ClipboardList size={21} />
                <strong>{data.questions.length}</strong>
                <span>Questions</span>
              </div>
            </div>

<div className="tabs">
              {[
                ["analysis", "Requirements"],
                ["questions", "Questions"],
                ["checklist", "Checklist"],
                ["brief", "Final brief"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  className={tab === id ? "tab active" : "tab"}
                  onClick={() => setTab(id)}
                >
                  {label}
                </button>
              ))}
            </div>

{tab === "analysis" && (
              <div className="tab-content">
                <div className="original">
                  <span>ORIGINAL CLIENT REQUEST</span>
                  <p>{message}</p>
                </div>

<h3 className="section-title green-text">
                  <CheckCircle2 size={20} />
                  Confirmed requirements
                </h3>

{data.confirmed.length === 0 && (
                  <p className="empty">No verified requirements found.</p>
                )}

{data.confirmed.map((item, i) => (
                  <div className="requirement" key={i}>
                    <h4>{item.requirement}</h4>
                    <blockquote>“{item.evidence}”</blockquote>
                    <small>Source evidence verified</small>
                  </div>
                ))}

<h3 className="section-title amber-text">
                  <AlertTriangle size={20} />
                  Unclear requirements
                </h3>

{data.unclear.length === 0 && (
                  <p className="empty">No unclear wording identified.</p>
                )}

{data.unclear.map((item, i) => (
                  <div className="requirement" key={i}>
                    <h4>{item.requirement}</h4>
                    <p>{item.reason}</p>
                  </div>
                ))}

<h3 className="section-title red-text">
                  <HelpCircle size={20} />
                  Missing information
                </h3>

<div className="missing-grid">
                  {data.missing.map((item, i) => (
                    <div key={i}>{item}</div>
                  ))}
                </div>
              </div>
            )}

{tab === "questions" && (
              <div className="tab-content">
                <h3>Questions to ask your client</h3>
                <p className="muted">
                  Resolve critical decisions before committing.
                </p>

{data.questions.map((item, i) => (
<div className="requirement question" key={i}>
<span className={`priority ${item.priority}`}>
{item.priority} priority
</span>
<h4>{i + 1}. {item.question}</h4>
<p>{item.reason}</p>
</div>
))}
</div>
)}

{tab === "checklist" && (
<div className="tab-content">
<h3>Confirmed scope checklist</h3>
<p className="muted">
Based on explicitly stated deliverables.
</p>

{data.checklist.length === 0 && (
<p className="empty">No confirmed deliverables yet.</p>
)}

{data.checklist.map((item, i) => (
<label className="check-item" key={i}>
<input type="checkbox" />
<span>{item}</span>
</label>
))}
</div>
)}

{tab === "brief" && (
<div className="tab-content">
<div className="editor-heading">
<div>
<h3>Your project brief</h3>
<p className="muted">Edit before sharing.</p>
</div>

<button className="copy-button" onClick={copyBrief}>
<Copy size={17} />
{copied ? "Copied!" : "Copy brief"}
</button>
</div>

<textarea
className="brief-editor"
value={brief}
onChange={(e) => setBrief(e.target.value)}
/>
</div>
)}
</section>
)}

<section className="principle">
<Sparkles size={20} />
<p>
<strong>Evidence over assumptions.</strong>
<br />
AI-generated analysis should always be reviewed before
sharing with your client.
</p>
</section>
</main>

<footer>
<div className="brand">
brief<span className="brand-green">ready.</span>
</div>
<span>Built for people who build for others.</span>
<span>© BriefReady</span>
</footer>
</div>
);
}



