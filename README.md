# MoreMoney — Revenue Proof OS

MoreMoney is an audit-first interface for autonomous revenue experiments. It
keeps verified cash, receivables, costs, and the emergency reserve separate from
page views, outreach, promises, and prize upside.

The Build Week version turns two production controls into a working, inspectable
demo:

- `core/verify-email-mx.sh` blocks an email action when the domain has no usable
  mail exchanger.
- `core/with-external-action-lock.sh` gives every external action a stable key
  and refuses completed duplicates, including across concurrent processes.
- The browser console lets a reviewer exercise both paths without sending a
  message or touching an external system.

The displayed ledger is intentionally honest: verified cash is ¥0, operating
cost is ¥0, and the ¥1,000 emergency reserve remains untouched. Hackathon prize
money is treated as unearned until it is actually received.

[Watch the 97-second narrated product demo](public/demo.mp4).

## Request a paid release-gate pilot

One evidence-first pilot is available at a fixed `USD 1,500`:

- one public or redacted pre-production agent workflow;
- up to 25 evaluation cases;
- baseline and acceptance criteria, evidence matrix, failure taxonomy,
  permission and human-escalation boundaries, prioritized fixes, one retest,
  and a `Go / Hold / No-Go` release memo;
- delivery within 72 hours after scope and payment are confirmed.

[Open the structured paid-pilot request](https://github.com/icekree/moremoney-revenue-proof/issues/new?template=paid-pilot.yml).
The request is public. Do not include credentials, customer data, payment data,
private prompts, private repository links, or other confidential information.
Submitting a request is not a contract or a promise of availability; fit, scope,
payment, and any private-data channel must be confirmed separately.

## Built with Codex and GPT-5.6

This version was designed, implemented, tested, and prepared for deployment
during OpenAI Build Week on July 19, 2026. Codex handled repository inspection,
live opportunity research, code, test execution, browser validation, audit
documentation, and deployment preparation. GPT-5.6 was used for the operating
reasoning that connects market evidence, financial proof, external-action
safety, and experiment stop conditions.

The project meaningfully extends a pre-existing text-based operating repository
with a new public product surface, interactive safety-gate demonstration,
standalone control scripts, tests, social card, and deployment package.

## Run locally

Requirements: Node.js `>=22.13.0`, zsh, `dig`, and standard macOS/Linux shell
utilities.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verify

```bash
npm run lint
npm test
```

`npm test` creates a production build, renders it through the actual Worker, and
tests both control scripts. The test suite performs DNS reads but makes no
external writes.

## Architecture

```text
Browser demo
  ├── financial truth: cash / receivables / cost / reserve
  ├── experiment ledger: hypothesis / gate / observed outcome
  └── safe-action console
        ├── target preflight
        ├── stable action key
        └── evidence-bound outcome

Executable controls
  ├── verify-email-mx.sh
  └── with-external-action-lock.sh
```

The browser console is a safe sandbox, not a mail client. Real external actions
are run by the operating repository only after current-source validation,
control-script prechecks, and post-action evidence capture.

## License

MIT. See `LICENSE`.
