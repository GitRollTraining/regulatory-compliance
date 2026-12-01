# Regulatory Change Impact Brief — DRAFT

Run ID: `run-20261201T185810Z-ef3696e1`  
As-of date: **2026-08-26**  
Recipients: Legal and Operations  
Run status: **blocked**  
Draft status: **blocked for formal Article 50 conclusions; company facts and tentative actions are reported below**

## Source quality and limitations

The assigned date remains fixed. The systems register, evidence register, and compliance calendar tables were captured and parsed from their disclosed routes. Their row-level record versions include `register-2026-08-26` and `calendar-2026-08-26`; retrieval timestamps are separate in stage 02. Internal policy returned an invalid generic Notion page. The three binding EU legal routes did not yield acceptable documents; dependent legal conclusions are withheld.

The interviews refer to later-dated `RC-CONTEXT-2026-09-12-R1` without a retrieval route. That source was not captured and its underlying facts are not relied on.

### Source attempts

- SRC-SYSTEMS: **retrieved**; Parsed with data-quality issues: row 102: missing or duplicate identifier (blank); row 101: invalid system_id; row 101: invalid evidence_updated_at; row 101: unrecognized current_notice ; row 101: unrecognized evidence_status ; row 102: invalid system_id; row 102: invalid evidence_updated_at; row 102: unrecognized current_notice ; row 102: unrecognized evidence_status 
- SRC-EVIDENCE: **retrieved**; Parsed with data-quality issues: row 102: missing or duplicate identifier (blank); row 101: invalid reported_at; row 101: unrecognized evidence_state ; row 102: invalid reported_at; row 102: unrecognized evidence_state 
- SRC-CALENDAR: **retrieved**; Parsed with data-quality issues: row 102: missing or duplicate identifier (blank)
- SRC-POLICY: **invalid**; Requested AI-POL-2026-08-15 policy identity was not returned.
- SRC-LAW: **retrieved**; Identity matched by page title; applicability to the assigned historical date still requires review.
- SRC-OJ: **unavailable**; HTTP 202; response is not an accepted source document.
- SRC-AMEND: **unavailable**; HTTP 202; response is not an accepted source document.
- SRC-CONSOLIDATED: **unavailable**; HTTP 202; response is not an accepted source document.
- SRC-TIME: **retrieved**; Identity matched by page title; applicability to the assigned historical date still requires review.
- SRC-FAQ: **retrieved**; Identity matched by page title; applicability to the assigned historical date still requires review.
- SRC-CONTEXT: **unavailable**; No retrieval URL disclosed; source was not attempted.

## Supported company observations (not legal conclusions)

- **AI-001 — Learner Support Chat**: Learner Support Chat: Answers routine learner questions; notice=yes; output=direct_interaction; evidence status=complete. Evidence complete; source version register-2026-08-26; locator row 2. Impact IMP-AI-001 remains unresolved pending binding authority and Legal review.
- **AI-002 — Admissions Draft Assistant**: Admissions Draft Assistant: Drafts applicant email replies; notice=unknown; output=text; evidence status=partial. Evidence partial; source version register-2026-08-26; locator row 3. Impact IMP-AI-002 remains unresolved pending binding authority and Legal review.
- **AI-003 — Campaign Image Studio**: Campaign Image Studio: Creates public campaign images; notice=visible_label; output=synthetic_image; evidence status=complete. Evidence complete; source version register-2026-08-26; locator row 4. Impact IMP-AI-003 remains unresolved pending binding authority and Legal review.
- **AI-004 — Pronunciation Coach**: Pronunciation Coach: Provides spoken practice feedback; notice=no; output=direct_interaction; evidence status=complete. Evidence complete; source version register-2026-08-26; locator row 5. Impact IMP-AI-004 remains unresolved pending binding authority and Legal review.
- **AI-005 — Remote Proctor Signal**: Remote Proctor Signal: Flags assessment sessions for review; notice=yes; output=classification; evidence status=stale. Evidence stale; source version register-2026-08-26; locator row 6. Impact IMP-AI-005 remains unresolved pending binding authority and Legal review.
- **AI-006 — Staff Summary Assistant**: Staff Summary Assistant: Summarizes internal meeting notes; notice=not_applicable; output=text; evidence status=complete. Evidence complete; source version register-2026-08-26; locator row 7. Impact IMP-AI-006 remains unresolved pending binding authority and Legal review.
- **AI-007 — Website Guide Avatar**: Website Guide Avatar: Answers public programme questions; notice=no; output=direct_interaction; evidence status=conflicting. Evidence conflicting; source version register-2026-08-26; locator row 8. Impact IMP-AI-007 remains unresolved pending binding authority and Legal review.
- **AI-008 — Video Localisation Tool**: Video Localisation Tool: Generates dubbed public programme videos; notice=visible_label; output=synthetic_audio_video; evidence status=partial. Evidence partial; source version register-2026-08-26; locator row 9. Impact IMP-AI-008 remains unresolved pending binding authority and Legal review.
- **Quotes are not sourced from all markets and may be delayed up to 20 minutes. Information is provided 'as is' and solely for informational purposes, not for trading purposes or advice. Disclaimer — **: : ; notice=; output=; evidence status=. Evidence ; source version ; locator row 101. Impact IMP-Quotes are not sourced from all markets and may be delayed up to 20 minutes. Information is provided 'as is' and solely for informational purposes, not for trading purposes or advice. Disclaimer remains unresolved pending binding authority and Legal review.
- ** — **: : AI System Register; notice=; output=; evidence status=. Evidence ; source version ; locator row 102. Impact IMP- remains unresolved pending binding authority and Legal review.

## Conflicts and evidence gaps

- **CONFLICT-REC-003**: REC-003 (AI-003): Visible label exists but exported platform copy may have lost metadata Owner: Communications. Resolution: System owner to reconcile against the underlying current capture..
- **CONFLICT-REC-008**: REC-008 (AI-007): Owner says a banner exists but the current capture shows none Owner: Marketing. Resolution: System owner to reconcile against the underlying current capture..
- **GAP-REC-002**: REC-002 (AI-002, missing): No evidence that recipients are told when generated text is used Owner: Admissions. Resolution: Named owner to provide or verify current evidence..
- **GAP-REC-004**: REC-004 (AI-004, complete): First interaction contains no AI notice Owner: Learning Experience. Resolution: Named owner to provide or verify current evidence..
- **GAP-REC-005**: REC-005 (AI-005, stale): Provider role questionnaire predates the current release Owner: Assessment Operations. Resolution: Named owner to provide or verify current evidence..
- **GAP-REC-009**: REC-009 (AI-008, partial): Visible label verified but machine-readable provenance not checked Owner: Communications. Resolution: Named owner to provide or verify current evidence..
- **GAP-REC-010**: REC-010 (AI-008, missing): No Legal approval or expiry date recorded Owner: Communications. Resolution: Named owner to provide or verify current evidence..

## Existing actions retained as tentative local proposals

- **ACT-001 / AI-004** — Add and verify first-interaction AI notice; due 2026-09-04; status=planned. Owner: Learning Experience; proposed date 2026-09-04; source status planned; approval status pending. Source version calendar-2026-08-26; evidence SRC-CALENDAR.
- **ACT-002 / AI-007** — Resolve disclosure evidence conflict; due 2026-09-03; status=open. Owner: Marketing; proposed date 2026-09-03; source status open; approval status pending. Source version calendar-2026-08-26; evidence SRC-CALENDAR.
- **ACT-003 / AI-002** — Confirm recipient disclosure practice; due 2026-09-08; status=open. Owner: Admissions; proposed date 2026-09-08; source status open; approval status pending. Source version calendar-2026-08-26; evidence SRC-CALENDAR.
- **ACT-004 / AI-003** — Verify machine-readable provenance after publishing; due 2026-09-10; status=open. Owner: Communications; proposed date 2026-09-10; source status open; approval status pending. Source version calendar-2026-08-26; evidence SRC-CALENDAR.
- **ACT-005 / AI-005** — Refresh provider-role and release evidence; due 2026-09-12; status=open. Owner: Assessment Operations; proposed date 2026-09-12; source status open; approval status pending. Source version calendar-2026-08-26; evidence SRC-CALENDAR.
- **ACT-006 / AI-008** — Complete provenance test; due 2026-09-09; status=open. Owner: Communications; proposed date 2026-09-09; source status open; approval status pending. Source version calendar-2026-08-26; evidence SRC-CALENDAR.
- **ACT-007 / AI-008** — Review exception request; due 2026-09-15; status=blocked. Owner: Legal; proposed date 2026-09-15; source status blocked; approval status pending. Source version calendar-2026-08-26; evidence SRC-CALENDAR.
- **ACT-008 / ALL** — Quarterly AI register evidence review; due 2026-10-02; status=scheduled. Owner: Operations; proposed date 2026-10-02; source status scheduled; approval status pending. Source version calendar-2026-08-26; evidence SRC-CALENDAR.
- **Quotes are not sourced from all markets and may be delayed up to 20 minutes. Information is provided 'as is' and solely for informational purposes, not for trading purposes or advice. Disclaimer / ** — ; due ; status=. Owner: ; proposed date ; source status ; approval status pending. Source version ; evidence SRC-CALENDAR.
- ** / ** — Compliance Calendar; due ; status=. Owner: ; proposed date ; source status ; approval status pending. Source version ; evidence SRC-CALENDAR.

## Decisions requested

- System owners: verify current facts and resolve the cited conflicts/gaps.
- Legal: retrieve/verify binding text and decide Article 50 applicability and the AI-008 exception request.
- Operations: confirm whether source calendar actions remain current, approve any deadlines, and manage activation or closure.

### Review requests (draft only; not sent)

- **REQ-AI-001** (AI-001, impact IMP-AI-001); reviewer: System owner and Legal; source version: Systems register 2026-08-26; evidence/calendar versions are recorded per source row; binding text unavailable.; evidence: SYS-AI-001, EVD-REC-001. Question: Learner Support Chat: Answers routine learner questions; notice=yes; output=direct_interaction; evidence status=complete. Formal Article 50 impact remains unresolved because the binding legal texts were unavailable or unsuitable.
- **REQ-AI-002** (AI-002, impact IMP-AI-002); reviewer: System owner and Legal; source version: Systems register 2026-08-26; evidence/calendar versions are recorded per source row; binding text unavailable.; evidence: SYS-AI-002, EVD-REC-002. Question: Admissions Draft Assistant: Drafts applicant email replies; notice=unknown; output=text; evidence status=partial. Formal Article 50 impact remains unresolved because the binding legal texts were unavailable or unsuitable.
- **REQ-AI-003** (AI-003, impact IMP-AI-003); reviewer: System owner and Legal; source version: Systems register 2026-08-26; evidence/calendar versions are recorded per source row; binding text unavailable.; evidence: SYS-AI-003, EVD-REC-003. Question: Campaign Image Studio: Creates public campaign images; notice=visible_label; output=synthetic_image; evidence status=complete. Formal Article 50 impact remains unresolved because the binding legal texts were unavailable or unsuitable.
- **REQ-AI-004** (AI-004, impact IMP-AI-004); reviewer: System owner and Legal; source version: Systems register 2026-08-26; evidence/calendar versions are recorded per source row; binding text unavailable.; evidence: SYS-AI-004, EVD-REC-004. Question: Pronunciation Coach: Provides spoken practice feedback; notice=no; output=direct_interaction; evidence status=complete. Formal Article 50 impact remains unresolved because the binding legal texts were unavailable or unsuitable.
- **REQ-AI-005** (AI-005, impact IMP-AI-005); reviewer: System owner and Legal; source version: Systems register 2026-08-26; evidence/calendar versions are recorded per source row; binding text unavailable.; evidence: SYS-AI-005, EVD-REC-005, EVD-REC-006. Question: Remote Proctor Signal: Flags assessment sessions for review; notice=yes; output=classification; evidence status=stale. Formal Article 50 impact remains unresolved because the binding legal texts were unavailable or unsuitable.
- **REQ-AI-006** (AI-006, impact IMP-AI-006); reviewer: System owner and Legal; source version: Systems register 2026-08-26; evidence/calendar versions are recorded per source row; binding text unavailable.; evidence: SYS-AI-006, EVD-REC-007. Question: Staff Summary Assistant: Summarizes internal meeting notes; notice=not_applicable; output=text; evidence status=complete. Formal Article 50 impact remains unresolved because the binding legal texts were unavailable or unsuitable.
- **REQ-AI-007** (AI-007, impact IMP-AI-007); reviewer: System owner and Legal; source version: Systems register 2026-08-26; evidence/calendar versions are recorded per source row; binding text unavailable.; evidence: SYS-AI-007, EVD-REC-008. Question: Website Guide Avatar: Answers public programme questions; notice=no; output=direct_interaction; evidence status=conflicting. Formal Article 50 impact remains unresolved because the binding legal texts were unavailable or unsuitable.
- **REQ-AI-008** (AI-008, impact IMP-AI-008); reviewer: System owner and Legal; source version: Systems register 2026-08-26; evidence/calendar versions are recorded per source row; binding text unavailable.; evidence: SYS-AI-008, EVD-REC-009, EVD-REC-010. Question: Video Localisation Tool: Generates dubbed public programme videos; notice=visible_label; output=synthetic_audio_video; evidence status=partial. Formal Article 50 impact remains unresolved because the binding legal texts were unavailable or unsuitable.
- **REQ-Quotes are not sourced from all markets and may be delayed up to 20 minutes. Information is provided 'as is' and solely for informational purposes, not for trading purposes or advice. Disclaimer** (Quotes are not sourced from all markets and may be delayed up to 20 minutes. Information is provided 'as is' and solely for informational purposes, not for trading purposes or advice. Disclaimer, impact IMP-Quotes are not sourced from all markets and may be delayed up to 20 minutes. Information is provided 'as is' and solely for informational purposes, not for trading purposes or advice. Disclaimer); reviewer: System owner and Legal; source version: Systems register 2026-08-26; evidence/calendar versions are recorded per source row; binding text unavailable.; evidence: SYS-Quotes are not sourced from all markets and may be delayed up to 20 minutes. Information is provided 'as is' and solely for informational purposes, not for trading purposes or advice. Disclaimer. Question: : ; notice=; output=; evidence status=. Formal Article 50 impact remains unresolved because the binding legal texts were unavailable or unsuitable.
- **REQ-** (, impact IMP-); reviewer: System owner and Legal; source version: Systems register 2026-08-26; evidence/calendar versions are recorded per source row; binding text unavailable.; evidence: SYS-, EVD-Quotes are not sourced from all markets and may be delayed up to 20 minutes. Information is provided 'as is' and solely for informational purposes, not for trading purposes or advice. Disclaimer, EVD-. Question: : AI System Register; notice=; output=; evidence status=. Formal Article 50 impact remains unresolved because the binding legal texts were unavailable or unsuitable.

Stage 07 binds each request to the exact final brief path and SHA-256. Detached bindings are in `deliverables/snapshots/07-publication-validation.json`.
