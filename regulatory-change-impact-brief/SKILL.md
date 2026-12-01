---
name: regulatory-change-impact-brief
description: Prepare an evidence-traceable draft review of organizational AI use against EU AI Act Article 50. Use when the user requests a Quillhaven Article 50 impact review or a repeat run of its review package.
---

# Regulatory Change Impact Brief

Prepare a review-ready draft for Legal and Operations from current disclosed company sources and official legal routes. Legal retains legal interpretations and exceptions; Operations retains policy activation, approved deadlines, and incident closure; system owners verify facts. This skill produces drafts and technical validation only.

## Run

From the repository root, execute `node --use-system-ca regulatory-change-impact-brief/scripts/run.mjs --config regulatory-change-impact-brief/references/sources.json`. Node.js 22 or newer is required. The command uses built-in Node modules and has no package dependencies. Do not place credentials in the repository.

Before a run, review `references/decisions.md` and `references/sources.json`. Source locators are runtime inputs and must be refreshed from the stakeholder-disclosed routes. The fixed assignment as-of date is 2026-08-26; source retrieval time and source-effective/revision dates remain separate. A later-dated source may be retained as evidence but cannot establish a historical fact unless it expressly establishes that fact as of the review date.

The command attempts every configured route on each run, captures response bytes locally, records failures and unsuitable responses, and never silently substitutes a local copy. Inspect identity, version, effective date, and content suitability before relying on a retrieved item. A login page, landing page, or ambiguous document is not valid source evidence. If a live source needs an authenticated native platform and cannot be read through the configured route, retain the failed attempt and report the blocker.

The seven snapshots under `deliverables/snapshots/` are one hash-linked run. The three draft artifacts are generated from the run's source records. Unavailable binding authority blocks dependent formal conclusions; unrelated supported facts may remain as a bounded partial package. Unknown systems, owners, actions, dates, or decisions remain unresolved. Do not make up evidence, reviewer feedback, or approval.

On rerun, archive the existing snapshots, source captures, and three drafts under `deliverables/history/<old-run-id>/` before replacing them. The command generates fresh run and snapshot IDs, records the superseded run and retry reason, and retains technical errors. Validate the current snapshots, source evidence, cross-file references, hashes, and calendar before reporting success.

Read `references/decisions.md` for the implementation choices and their trade-offs. Never send review requests, publish findings, change source records, activate policy, close incidents, or write to a production calendar.
