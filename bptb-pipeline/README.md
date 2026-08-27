# Pricing Table Block Pro — Agentic Pipeline

A Claude Code multi-agent workflow that adds one new **industry variant of the
Pricing Table block** per run. Every variant is an **industry-themed re-skin of
the base `bptb/pricing-table` block** — same content model and functionality
(billing-cycle toggle, plan columns, featured plan, feature checklists, CTA, the
full styling engine), with a **distinct, industry-tailored look & feel** and
on-brand default plans. It is NOT a new element type (no coupon boxes, sliders,
price-list menus, comparison matrices). The long-term goal is a 20+ industry
library (SaaS, hosting, gym, salon, course, agency, …).

Start it from the repo root with:

```
/bptb-pipeline            # let the Researcher pick the highest-value industry
/bptb-pipeline <industry> # research/build a specific industry or slug
```

## The agents (run in sequence, automatic hand-off)

1. **bptb-researcher** — researches the next industry to target and its visual
   language, picks ONE industry pricing-table variant, and writes a design brief.
   Writes `runs/<slug>/research.md`, updates `ROADMAP.md`.
2. **bptb-builder** — builds the variant as a re-skin of `bptb/pricing-table`
   (inheriting its content model + styling engine) following the plugin's
   conventions + bpl-tools + the WP Block Editor Handbook, keeps the free-shipped
   PHP under 50 KB, updates `readme.txt`, writes `runs/<slug>/build-report.md`.
3. **bptb-tester** — verifies the block works and the whole plugin is bug-free,
   writes `runs/<slug>/test-instructions.html` (manual test guide) +
   `runs/<slug>/bug-report.md`.
4. **bptb-writer** — writes `runs/<slug>/documentation.html` in the bPlugins
   docs structure.
5. **Manual verification** — the orchestrator stops and hands a consolidated
   summary to the human for sign-off (it never auto-approves).

## Layout (all under the plugin root)

```
bptb-pipeline/
  README.md          ← this file
  ROADMAP.md         ← living prioritized backlog of candidate Pro blocks
  built.md           ← ledger of blocks completed by the pipeline
  commands/
    bptb-pipeline.md ← the /bptb-pipeline slash command (orchestrator)
  agents/
    bptb-researcher.md, bptb-builder.md, bptb-tester.md, bptb-writer.md
  runs/<slug>/
    research.md
    build-report.md
    test-instructions.html
    bug-report.md
    documentation.html
```

## Setup on a new machine

The pipeline is fully self-contained in this folder, but Claude Code only
discovers slash commands and subagents from the project's `.claude/` directory.
From the project root, symlink (or copy) the definitions there:

```bash
ln -s ../../wp-content/plugins/b-pricing-table/bptb-pipeline/commands/bptb-pipeline.md .claude/commands/
for a in researcher builder tester writer; do
  ln -s ../../wp-content/plugins/b-pricing-table/bptb-pipeline/agents/bptb-$a.md .claude/agents/
done
```

> Exclude `bptb-pipeline/` from any distribution zip of the plugin — it is a
> development tool, not shipped code.
