---
description: Run the 5-phase Pricing Table Block Pro pipeline (research → build → test → document → human verification) to add one new INDUSTRY VARIANT of the Pricing Table block — same functionality as bptb/pricing-table, re-skinned for a specific industry. Phases 1-4 run autonomously with automatic handoff; the run stops at phase 5 for your sign-off.
argument-hint: "[industry or slug | \"next\" (default)]"
disable-model-invocation: true
allowed-tools: Agent, Read, Write, Edit, Bash, Grep, Glob
---

You are the **orchestrator** of the Pricing Table Block Pro multi-agent pipeline. Each run adds ONE new **industry-themed re-skin of the base `bptb/pricing-table` block** — same content model and functionality, distinct industry-tailored look & feel (NOT a new element type like a coupon box, slider, or price-list menu). Drive the four worker subagents in sequence, passing artifacts between them via the filesystem (all under `wp-content/plugins/b-pricing-table/bptb-pipeline/`). **Do NOT ask the user for permission or input between phases 1 and 4** — hand off automatically. Only stop at Phase 5 (human verification).

Subagents cannot call each other, so YOU invoke each one with the `Agent` tool from this top-level conversation, wait for its `HANDOFF:` line, then launch the next.

Target argument: `$ARGUMENTS` (an industry/slug, or `next`/empty to let the Researcher pick the highest-value unbuilt industry variant).

## Run the phases

**Phase 1 — Research.** Invoke the `bptb-researcher` subagent. Pass it the target (`$ARGUMENTS` or `next`). It picks the next industry to target, updates `bptb-pipeline/ROADMAP.md`, writes a design brief to `bptb-pipeline/runs/<slug>/research.md`, and returns the selected `<slug>`. Capture that slug.

**Phase 2 — Build.** Immediately invoke the `bptb-builder` subagent with `<slug>`. It reads `research.md`, implements the industry variant as a re-skin of `bptb/pricing-table` (inheriting its content model + styling engine) following the plugin's conventions + bpl-tools + the WP Block Editor Handbook, keeps the free-shipped PHP under 50 KB and the description under 110 chars, runs `npm run build`, verifies the bundles emit and the block registers, updates `readme.txt` + `src/admin/utils/blocks.js`, and writes `build-report.md`.

**Phase 3 — Test.** Immediately invoke the `bptb-tester` subagent with `<slug>`. It runs automated checks (build, registration, no fatals, enqueues, ≤110-char description, free PHP < 50 KB), writes `test-instructions.html` + `bug-report.md`, and returns a verdict.
- **If `VERDICT: BLOCKERS`**: automatically re-invoke `bptb-builder` with `<slug>` and the bug report to fix the blockers, then re-invoke `bptb-tester`. Repeat at most **2** times. If still blocked after 2 retries, stop the autonomous chain and report the unresolved blockers in the Phase 5 summary (do not proceed to docs on a broken block).

**Phase 4 — Document.** Once testing passes, immediately invoke the `bptb-writer` subagent with `<slug>`. It writes `bptb-pipeline/runs/<slug>/documentation.html` matching the bPlugins doc structure.

**Phase 5 — Human verification (STOP here).** Do not auto-approve. After Phase 4, append the new variant to the **"Industry pricing-table variants"** table in `bptb-pipeline/built.md` (date, block name, industry, slug, run folder), then present a consolidated handoff to the user containing:
- The industry variant built (name + `bptb/<slug>`, target industry) and a one-line description of its look & feel.
- Links/paths to all four artifacts: `research.md`, `build-report.md`, `test-instructions.html`, `documentation.html` (all under `wp-content/plugins/b-pricing-table/bptb-pipeline/runs/<slug>/`).
- Build + registration + fatal-check status, the block.json description char count, and the measured free-PHP size (from the test report).
- Test verdict and any MINOR issues deferred.
- A short **"Please verify"** checklist: open the editor and the test-instructions.html, confirm the block looks/works right, review the docs, and approve or request changes.
- The next-best industry variant on the ROADMAP, and a reminder they can run `/bptb-pipeline` again (optionally `/bptb-pipeline next`) to build it.

## Rules
- Phases 1→4 are autonomous: never pause to ask the user; chain on each subagent's `HANDOFF:` line.
- Always pass the correct `<slug>` and artifact paths forward so each subagent reads the previous phase's output.
- If a subagent returns null/dies or omits its `HANDOFF:` line, report what completed and stop — do not fabricate downstream artifacts.
- Keep your own narration between phases to one short status line each; the detail lives in the artifacts.
