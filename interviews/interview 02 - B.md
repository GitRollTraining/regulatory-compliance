# Project B — Regulatory Change Impact Interview

Participant: O'Dellshae · Exported: 11/29/2026, 8:07:10 PM

## Compliance and Operations Manager · Compliance and Operations Manager

**O'Dellshae** · Voice · 07:58 PM

Hi again. I'm a Dolce and also I am the an automation specialist working on the brief skill. I had some follow-up questions I would like to ask you about the final review approval process.

**Compliance and Operations Manager** · Voice · 07:58 PM

I spend too much time chasing inconsistent AI-use records and turning them into a review package. Legal and Operations need to see what the evidence actually supports, what is still uncertain, and who needs to act. I would like repeatable help preparing that package while keeping their decisions with them. What specific part of the process would you like to investigate?

**O'Dellshae** · Voice · 07:59 PM

In terms of the deliverables that are needed for this skill and this repeatable action, is there any preferred reporting terminology or level of detail I need to include?

**Compliance and Operations Manager** · Voice · 07:59 PM

We use specific terms like "complete," "partial," "conflicting," or "missing" based on the actual evidence report for each system rather than general labels. Legal requires the exact paragraph text, actor roles, and evidence conflicts, while Operations needs actionable owners and proposed dates. Which report details are you most interested in?

**O'Dellshae** · Voice · 07:59 PM

Are there any required information for each identified?

**Compliance and Operations Manager** · Voice · 07:59 PM

Yes, for each system impact, we must document the owner, the use case, the exposed group, the disclosure state, the human-review path, and a reference to the evidence. If an exception is involved, we also need the owner, rationale, expiry, and Legal approval.

**O'Dellshae** · Voice · 08:00 PM

Okay, is there anything further I should know about the required evidence references or traceability standards?

**Compliance and Operations Manager** · Voice · 08:00 PM

We must link back to specific evidence records, like the ones identifying gaps or exceptions, rather than relying on general summaries. A report mentioning a screenshot isn't enough unless we've actually inspected the underlying document. Is there a particular evidence type you're focusing on?

**O'Dellshae** · Voice · 08:00 PM

Not particularly, but is there an expected presentation of the confirmed findings, conflicts, or any unresolved matters?

**Compliance and Operations Manager** · Voice · 08:00 PM

We use an impact register, a concise brief, and a local draft action calendar to present our findings. Conflicts and unresolved items must remain clearly visible and cannot be assumed as compliant or approved until addressed.

**O'Dellshae** · Voice · 08:01 PM

Okay, is there any other information I should know about the action register information?

**Compliance and Operations Manager** · Voice · 08:01 PM

The action register includes proposed actions, responsible owners, proposed dates, and review questions. It must also account for existing calendar actions from the CALENDAR source, ensuring nothing is lost or duplicated.

- [SYSTEMS](https://docs.google.com/spreadsheets/d/10ky745H_1h9XbGCXPJsiRp5yfdeU08TZtmrsCMinGgU)
- [CALENDAR](https://docs.google.com/spreadsheets/d/1xtXl_P7Yb9LaECZjjgtlyI-idoAJTAhH-1gQ4vQaCGA)

**O'Dellshae** · Voice · 08:01 PM

What are the expectations for proposed deadlines and ownership?

**Compliance and Operations Manager** · Voice · 08:01 PM

Operations expects a clear responsible owner and a proposed date for each action. We must avoid arbitrary cutoffs and ensure all dates are based on realistic operational timelines found in the CALENDAR source.

- [SYSTEMS](https://docs.google.com/spreadsheets/d/10ky745H_1h9XbGCXPJsiRp5yfdeU08TZtmrsCMinGgU)
- [CALENDAR](https://docs.google.com/spreadsheets/d/1xtXl_P7Yb9LaECZjjgtlyI-idoAJTAhH-1gQ4vQaCGA)

**O'Dellshae** · Voice · 08:01 PM

What are the requirements for documented decisions requested from reviewers?

**Compliance and Operations Manager** · Voice · 08:01 PM

A review reply must identify the request, subject, and version, name the authorized role, give the outcome, provide reasons or conditions, and include the decision time.

**O'Dellshae** · Voice · 08:01 PM

Okay, and what about the expectations for proposed calendar events?

**Compliance and Operations Manager** · Voice · 08:01 PM

Proposed calendar events need a dedicated owner and a proposed date based on operational realities. We must also ensure they don't duplicate existing actions listed in the CALENDAR source.

- [CALENDAR](https://docs.google.com/spreadsheets/d/1xtXl_P7Yb9LaECZjjgtlyI-idoAJTAhH-1gQ4vQaCGA)

**O'Dellshae** · Voice · 08:02 PM

Are there any formatting or organizational conventions for review-ready documentation?

**Compliance and Operations Manager** · Voice · 08:02 PM

We organize the documentation into an impact register, a concise brief, and a local draft action calendar. This structure ensures that all findings, conflicts, and proposed actions are transparent and easy for Legal and Operations to review.

**O'Dellshae** · Voice · 08:02 PM

Are there any internal standards for distinguishing draft findings from approved decisions?

**Compliance and Operations Manager** · Voice · 08:02 PM

We maintain draft findings distinctly until we receive a formal review reply. That reply must name the authorized role, outcomes, reasons, and the decision time for the specific draft.

**O'Dellshae** · Voice · 08:03 PM

I would like to clarify the permissions, the limitations, and the technical conditions governing the skill that I'll be creating. Can you give me some insight on that?

**Compliance and Operations Manager** · Voice · 08:03 PM

The skill must produce a read-only draft package and cannot mutate sources, authorize exceptions, or write to production calendars. Your automation engineering should keep the limits of partial work transparent. I need to leave in about fifteen minutes.

**O'Dellshae** · Voice · 08:03 PM

Is this skill permitted to use any kind of programming language, libraries, or dependencies?

**Compliance and Operations Manager** · Voice · 08:03 PM

I leave the automation engineering and choice of tools entirely to you. As long as the skill produces a read-only draft and respects the boundaries of Legal and Operations, you can use the approach that works best.

**O'Dellshae** · Voice · 08:03 PM

Thank you. All right.

**Compliance and Operations Manager** · Voice · 08:03 PM

We can discuss the

**O'Dellshae** · Voice · 08:03 PM

Go ahead. I'm sorry.

**Compliance and Operations Manager** · Voice · 08:03 PM

A review request must identify the question, subject, evidence reference, source revision, and the specific draft version.

**O'Dellshae** · Voice · 08:04 PM

Okay, thank you. And I do have some questions about certain operational circumstances that require human intervention. So, are there any known gaps in the organization's AI use inventory?

**Compliance and Operations Manager** · Voice · 08:04 PM

Yes, there are known gaps. For instance, the documentation for AI-005's current release has not established if it uses biometric data. Additionally, we have conflicts in REC-008 regarding missing banners for AI-007 and testing for machine-readable provenance and approval for AI-008.

**O'Dellshae** · Voice · 08:04 PM

Okay, are there any other known gaps in the compliance documentation?

**Compliance and Operations Manager** · Voice · 08:04 PM

The published-copy metadata conflict for AI-003 remains unresolved. Also, the current acquisition arrangement for AI-005 isn't supplied, so we can't confirm its developer or provider status.

**O'Dellshae** · Voice · 08:05 PM

When those gaps are available or there are gaps in any kind of organizational compliance, how do they need to be handled?

**Compliance and Operations Manager** · Voice · 08:05 PM

Missing evidence is unresolved, not a compliance result. We document these gaps in the register and ask the named system owners to provide the missing facts before any final legal interpretation.

**O'Dellshae** · Voice · 08:05 PM

Okay, are there any sources that are difficult to access or frequently unavailable?

**Compliance and Operations Manager** · Voice · 08:05 PM

Sometimes access issues occur with external legislative or internal Notion pages. If a source link fails, we preserve that observation and report it to the facilitator to hold dependent conclusions.

**O'Dellshae** · Voice · 08:05 PM

Are there any conflicting information between internal records?

**Compliance and Operations Manager** · Voice · 08:05 PM

Yes, we have conflicts such as the missing banner for AI-007 and the lack of machine-readable provenance testing and approval for AI-008. We document these in the register until system owners resolve them.

**O'Dellshae** · Voice · 08:05 PM

Thank you. Is there any unverified or outdated source information as well?

**Compliance and Operations Manager** · Voice · 08:05 PM

Yes, any captured page showing outdated text must be reconciled with current official sources. Stale or unverified evidence remains with the system owner until they provide up-to-date facts.

**O'Dellshae** · Voice · 08:06 PM

Are there any circumstances that prevent a reliable applicable determination?

**Compliance and Operations Manager** · Voice · 08:06 PM

Unavailable or outdated binding evidence, conflicting records, or exceptions lacking Legal approval prevent a formal applicability determination. Such determinations must be made by Legal.

**O'Dellshae** · Voice · 08:06 PM

What is the appropriate escalation contacts or responsible roles?

**Compliance and Operations Manager** · Voice · 08:06 PM

System owners are responsible for resolving inconsistencies in the records. Legal provides final interpretation of the law, and Operations manages policy activation and proposed dates.

**O'Dellshae** · Voice · 08:06 PM

Okay, I do believe that is all the questions I had, and thank you once again for taking the time to answer them for me.

**Compliance and Operations Manager** · Voice · 08:06 PM

You are very welcome, and I hope this helps you build the review package effectively.
