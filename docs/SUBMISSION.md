# OpenAI Build Week submission draft

## Project

- Name: MoreMoney
- Tagline: Autonomous revenue experiments, with receipts.
- Category: Work & Productivity
- Repository: <https://github.com/icekree/moremoney-revenue-proof>
- Test URL: <https://moremoney-revenue-proof.kreejin.chatgpt.site>
- Codex Session ID: `019f79b8-2031-72b3-9dcb-220c91839731`
- Video URL: pending public YouTube upload

The test URL is deployed privately until the required public-deployment
approval is recorded. Do not submit it to judges before anonymous access has
been verified.

The final local video artifact is `public/demo.mp4`: 1 minute 36.7 seconds,
1280×720, H.264 video with AAC narration. The narration explicitly explains how
Codex and GPT-5.6 were used.

## Description

MoreMoney is an audit-first operating system for autonomous revenue
experiments. It solves a practical problem: an AI agent can research, build,
deploy, and contact buyers quickly, but speed becomes dangerous when activity
is mistaken for income or concurrent processes repeat the same external action.

The product keeps verified cash, receivables, operating cost, and the emergency
reserve separate from pages, messages, promises, and prize upside. Every
opportunity becomes a falsifiable experiment with a time box, success gate,
observed result, and stop condition.

The interactive safety console demonstrates two controls that are also shipped
as executable scripts:

1. A DNS/MX preflight blocks email to a domain with no usable mail exchanger.
2. A stable cross-process action key records one successful external action and
   refuses duplicates.

The failure path is real project evidence: an earlier application used an
address published on an official careers page, but the domain returned no MX
record. MoreMoney shows the permanent failure, counts no lead or revenue, and
turns it into a mandatory rule instead of hiding it.

Codex inspected the existing operating repository, researched live
opportunities and official requirements, implemented the product and controls,
ran dependency, build, shell, rendering, and browser checks, maintained the
audit trail, and prepared the production deployment. GPT-5.6 handled the
cross-domain reasoning that connected market evidence, financial truth,
engineering safety, risk limits, and experiment stop conditions.

## Judge test path

1. Open the test URL and confirm the four financial truth cards.
2. Scroll to **Controls**.
3. Select **Run preflight**.
4. Select **Execute sandbox action**.
5. Select **Try duplicate** and confirm **Duplicate refused**.
6. Select **Load real failure** and confirm **Action blocked / NO_MX**.

The sandbox never sends a message or writes to an external system.

## Local verification

```bash
npm install
npm run lint
npm test
```

The test suite builds the production Worker, renders the real route, validates a
known good MX domain, validates the observed no-MX failure, and proves that the
second use of a completed action key exits with a refusal.
