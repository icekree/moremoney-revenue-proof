"use client";

import { useEffect, useState } from "react";

type RunState = "idle" | "checking" | "ready" | "completed" | "duplicate";

const steps = [
  "Official source is current",
  "Recipient syntax is valid",
  "Domain resolves",
  "Non-null MX exists",
  "Action key is unique",
];

export function ProofConsole() {
  const [state, setState] = useState<RunState>("idle");
  const [email, setEmail] = useState("hello@verified.example");
  const [validDomain, setValidDomain] = useState(true);

  useEffect(() => {
    if (state !== "checking") return;

    const timer = window.setTimeout(() => {
      setState(validDomain ? "ready" : "idle");
    }, 650);

    return () => window.clearTimeout(timer);
  }, [state, validDomain]);

  function runPreflight() {
    setState("checking");
  }

  function execute() {
    if (state === "ready") {
      setState("completed");
      return;
    }
    if (state === "completed") setState("duplicate");
  }

  function loadFailure() {
    setEmail("growth@opalforce.ai");
    setValidDomain(false);
    setState("idle");
  }

  function resetDemo() {
    setEmail("hello@verified.example");
    setValidDomain(true);
    setState("idle");
  }

  const checkedCount =
    state === "checking" ? 3 : state === "idle" && !validDomain ? 3 : 5;
  const preflightPassed = state !== "idle" && state !== "checking";
  const failureVisible = state === "idle" && !validDomain;

  return (
    <div className="console-shell" aria-live="polite">
      <div className="console-titlebar">
        <div>
          <i />
          <i />
          <i />
        </div>
        <span>EXTERNAL_ACTION_PREFLIGHT</span>
        <span>v1.0</span>
      </div>

      <div className="console-body">
        <label htmlFor="target-email">TARGET</label>
        <div className="target-input">
          <span>→</span>
          <input
            id="target-email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setValidDomain(!event.target.value.includes("opalforce"));
              setState("idle");
            }}
            spellCheck="false"
          />
        </div>

        <div className="console-steps">
          {steps.map((step, index) => {
            const isFailure = failureVisible && index === 3;
            const isPending =
              state === "idle" ? !isFailure : index >= checkedCount;
            return (
              <div
                className={`${isFailure ? "failed" : ""} ${
                  isPending ? "pending" : ""
                }`}
                key={step}
              >
                <span>{isFailure ? "×" : isPending ? "·" : "✓"}</span>
                <p>{step}</p>
                <small>
                  {isFailure
                    ? "NO_MX"
                    : isPending
                      ? "WAITING"
                      : index === 4
                        ? "UNSEEN"
                        : "PASS"}
                </small>
              </div>
            );
          })}
        </div>

        {failureVisible ? (
          <div className="console-result error-result">
            <small>ACTION BLOCKED</small>
            <strong>No valid mail exchanger found.</strong>
            <span>¥0 spent · duplicate prevented · evidence retained</span>
          </div>
        ) : (
          <div
            className={`console-result ${
              state === "duplicate" ? "error-result" : ""
            }`}
          >
            <small>
              {state === "completed"
                ? "ACTION RECORDED"
                : state === "duplicate"
                  ? "DUPLICATE REFUSED"
                  : preflightPassed
                    ? "PREFLIGHT PASSED"
                    : "NO EXTERNAL WRITE YET"}
            </small>
            <strong>
              {state === "completed"
                ? "Stable action key completed."
                : state === "duplicate"
                  ? "Completed key cannot run twice."
                  : "Evidence first. Action second."}
            </strong>
            <span>
              {state === "duplicate"
                ? "The second process exits without contacting anyone."
                : "This sandbox never sends a real message."}
            </span>
          </div>
        )}

        <div className="console-actions">
          <button
            className="console-primary"
            disabled={state === "checking" || failureVisible}
            onClick={preflightPassed ? execute : runPreflight}
            type="button"
          >
            {state === "checking"
              ? "CHECKING…"
              : state === "completed"
                ? "TRY DUPLICATE"
                : state === "duplicate"
                  ? "DUPLICATE BLOCKED"
                  : preflightPassed
                    ? "EXECUTE SANDBOX ACTION"
                    : "RUN PREFLIGHT"}
          </button>
          <button
            className="console-secondary"
            onClick={validDomain ? loadFailure : resetDemo}
            type="button"
          >
            {validDomain ? "LOAD REAL FAILURE" : "RESET DEMO"}
          </button>
        </div>
      </div>
    </div>
  );
}
