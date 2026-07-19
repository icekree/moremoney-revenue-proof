import type { Metadata } from "next";
import { ProofConsole } from "./components/ProofConsole";

export const metadata: Metadata = {
  title: "MoreMoney — Revenue Proof OS",
  description:
    "An audit-first operating system for autonomous revenue experiments.",
};

const experiments = [
  {
    id: "MM-EXP-001",
    title: "Agent reliability sprint",
    state: "WAITING",
    stateClass: "waiting",
    gate: "1 qualified scope discussion",
    actual: "0 replies · 0 cash",
  },
  {
    id: "MM-EXP-002",
    title: "AI evaluation contract",
    state: "STOPPED",
    stateClass: "stopped",
    gate: "Valid domain + MX",
    actual: "1 permanent failure · 0 cash",
  },
  {
    id: "MM-EXP-003",
    title: "OpenAI Build Week",
    state: "BUILDING",
    stateClass: "building",
    gate: "Eligible submission by deadline",
    actual: "Build verified · prize unearned",
  },
];

const sources = [
  ["Ledger", "Cash received", "¥0", "VERIFIED"],
  ["Receivables", "Written obligation", "¥0", "VERIFIED"],
  ["Emergency reserve", "Untouched", "¥1,000", "PROTECTED"],
  ["Operating cost", "Paid tools / ads", "¥0", "VERIFIED"],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="MoreMoney home">
          <span className="brand-mark">M</span>
          <span>
            <strong>MoreMoney</strong>
            <small>Revenue Proof OS</small>
          </span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#proof">Proof</a>
          <a href="#experiments">Experiments</a>
          <a href="#controls">Controls</a>
        </nav>
        <span className="live-pill">
          <i />
          LIVE AUDIT
        </span>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">AUTONOMOUS REVENUE, WITH RECEIPTS</p>
          <h1>
            Revenue without
            <br />
            <em>self-deception.</em>
          </h1>
          <p className="hero-lede">
            MoreMoney turns a high-stakes revenue goal into a continuously
            reviewed operating system. It lets an AI agent move fast while
            cash, risk, and external actions stay evidence-bound.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#controls">
              Test the safety gates <span>↘</span>
            </a>
            <a className="text-action" href="#experiments">
              Inspect the audit trail
            </a>
          </div>
        </div>

        <aside className="goal-card" aria-label="Current revenue goal">
          <div className="goal-card-head">
            <span>01 / NORTH STAR</span>
            <span className="chip">DAY 1</span>
          </div>
          <div className="goal-number">¥10,000,000</div>
          <p>Verified cash revenue by July 19, 2027</p>
          <div className="progress-track" aria-label="0 percent complete">
            <span />
          </div>
          <div className="goal-stats">
            <div>
              <small>VERIFIED CASH</small>
              <strong>¥0</strong>
            </div>
            <div>
              <small>DAYS LEFT</small>
              <strong>365</strong>
            </div>
            <div>
              <small>RESERVE USED</small>
              <strong>¥0</strong>
            </div>
          </div>
          <div className="truth-stamp">
            <span>✓</span>
            <div>
              <strong>No vanity metrics</strong>
              <small>Pages, emails, and promises are not revenue.</small>
            </div>
          </div>
        </aside>
      </section>

      <section className="truth-strip" id="proof" aria-label="Financial proof">
        {sources.map(([label, description, value, status]) => (
          <div className="truth-item" key={label}>
            <div>
              <small>{label}</small>
              <span>{description}</span>
            </div>
            <strong>{value}</strong>
            <i className={status === "PROTECTED" ? "protected" : ""}>
              {status}
            </i>
          </div>
        ))}
      </section>

      <section className="section experiments-section" id="experiments">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / ONE BOTTLENECK AT A TIME</p>
            <h2>Experiments are bets. The ledger is truth.</h2>
          </div>
          <p>
            Every action starts with a falsifiable hypothesis, a time box, and
            a stop condition. Failures improve the system instead of
            disappearing from the story.
          </p>
        </div>

        <div className="experiment-grid">
          {experiments.map((experiment, index) => (
            <article className="experiment-card" key={experiment.id}>
              <div className="experiment-top">
                <span>0{index + 1}</span>
                <i className={experiment.stateClass}>{experiment.state}</i>
              </div>
              <small>{experiment.id}</small>
              <h3>{experiment.title}</h3>
              <dl>
                <div>
                  <dt>SUCCESS GATE</dt>
                  <dd>{experiment.gate}</dd>
                </div>
                <div>
                  <dt>OBSERVED</dt>
                  <dd>{experiment.actual}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <div className="lesson-row">
          <span className="lesson-icon">↻</span>
          <div>
            <small>LATEST SYSTEM EVOLUTION</small>
            <p>
              An official career address bounced because its domain had no MX.
              The failure became a mandatory DNS preflight for every future
              email—not a hidden “outreach” success.
            </p>
          </div>
          <span className="lesson-date">JUL 19 · 18:25</span>
        </div>
      </section>

      <section className="section control-section" id="controls">
        <div className="control-copy">
          <p className="eyebrow">03 / SAFE AUTONOMY</p>
          <h2>The agent can move. The boundaries cannot.</h2>
          <p>
            MoreMoney separates speed from recklessness. Zero-cost research and
            reversible work continue autonomously; money, identity, and
            irreversible actions stay behind explicit gates.
          </p>
          <ol className="guard-list">
            <li>
              <span>1</span>
              <div>
                <strong>Validate the target</strong>
                <small>Current source, live endpoint, valid domain.</small>
              </div>
            </li>
            <li>
              <span>2</span>
              <div>
                <strong>Lock the action</strong>
                <small>One stable key across concurrent agent processes.</small>
              </div>
            </li>
            <li>
              <span>3</span>
              <div>
                <strong>Verify the outcome</strong>
                <small>Only observed evidence updates the operating state.</small>
              </div>
            </li>
          </ol>
        </div>
        <ProofConsole />
      </section>

      <section className="section codex-section">
        <div className="codex-label">
          <span className="brand-mark inverted">M</span>
          <span>BUILT DURING OPENAI BUILD WEEK</span>
        </div>
        <div>
          <p className="eyebrow">04 / CODEX + GPT-5.6</p>
          <h2>A coding agent became an accountable operator.</h2>
          <p>
            Codex inspected live systems, researched current demand, built and
            tested the safety controls, maintained the audit trail, and shipped
            this judge-ready interface. GPT-5.6 handled the cross-domain
            reasoning: separating market signals from proof, translating
            failure into enforceable gates, and keeping a year-long goal
            coherent across code, operations, and risk.
          </p>
        </div>
        <div className="codex-metrics">
          <div>
            <strong>0</strong>
            <span>UNVERIFIED CLAIMS</span>
          </div>
          <div>
            <strong>3</strong>
            <span>LIVE CONTROL LAYERS</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>REVIEW CADENCE</span>
          </div>
        </div>
      </section>

      <footer>
        <div>
          <strong>MoreMoney</strong>
          <span>Autonomy earns trust one verified action at a time.</span>
        </div>
        <p>
          Demo data reflects the real project state on July 19, 2026. No
          projected, promised, or prize money is counted as revenue.
        </p>
      </footer>
    </main>
  );
}
