# Class 8 — Final Two Release Gates (1 December 2026)

Repository: `sajidaeo39/Student-MCQ-Portal`  
Branch: `class8-completion-staging-20261127`  
Scope: Class 8 only; existing 5,168-row staging bank.  
Decision: **DRAFT / HOLD — NOT APPROVED FOR LIVE**

## Gate 1 — Academic verification

### Source availability
The four owner-provided Class 8 source PDFs were located in the supplied Google Drive folder and fetched into the working session:
- English 8 SNC 2023–24 (129 pages)
- Urdu 8 SNC 2023–24 (129 pages)
- Mathematics 8 SNC 2023–24 (241 pages)
- General Science 8 SNC 2023–24 (169 pages)

### Evidence already present in the current audit package
- 5,168 MCQs: English 680, Urdu 428, Mathematics 2,140, Science 1,920.
- Structural checks in the existing audit report: unique IDs, required fields, valid A–D keys, option presence, answer-text/key consistency.
- The 30 Nov verification report records 95 rule-based Mathematics recalculations as matching the keyed answers.
- The same report records source-page sampling / OCR coverage as English 25 unique pages, Urdu 129 pages, Mathematics 13 unique pages, Science 100 unique pages, plus the one-page calendar.
- Urdu has 288 broad recurring-skill records without individually pinned printed-page references.
- English has 12 reading groups with 5 questions each (180 below a 20-per-group planning target); Urdu has 20 lesson-reading groups with 5 each (300 below that planning target).
- Performance outcomes (speaking, listening, oral reading, extended writing, practical tasks) cannot be certified by MCQs alone and need separate classroom assessment.

### What this run could independently verify
- Re-opened the exact prior audit workbook, reading-gap tracker, remaining-work audit, and staging integration report.
- Re-opened the current 5,168-row release candidate and confirmed its four-subject inventory and draft/hold review metadata.
- Reconfirmed the source PDFs are scanned/image PDFs. Their full page-by-page human visual verification and independent subject-specialist sign-off were not completed in this run.
- No missing reading questions have been fabricated and no unverified answers or page references have been silently approved.

### Gate result
**NOT PASSED.** Structural QA and previously documented sampling are not equivalent to independent subject-specialist verification of every question, distractor, answer, explanation and source/SLO link. Keep all 5,168 records in DRAFT/HOLD. Do not mark them academically approved.

## Gate 2 — Interactive browser regression

### Available evidence
- Staging branch exists and contains the Class 8 integration.
- The repository handover identifies the public GitHub Pages URL as the live site: `https://sajidaeo39.github.io/Student-MCQ-Portal/`.
- The staging branch is not confirmed as a separately published staging deployment. No isolated staging URL or successful deployment run was verified.
- The connected browser tool could not access an originating browser context in this run.

### Gate result
**NOT RUN / NOT PASSED.** No claim is made that the following interactive flows passed:
- Class 8 selection and subject/month/SLO filters
- 9-question individual-subject practice
- 12-question Class 8 mixed test (3 per approved subject)
- Scoring, correct/incorrect answer review and feedback
- Mobile responsive layout and service-worker/offline loading

## Protection and next release action
- No production/live deployment was performed.
- No classes 1–7, existing student records, portal features, login, UI, or production data were changed in this run.
- Publish this branch to an isolated staging URL, run the listed interactive checks there, and obtain independent subject-specialist sign-off before approving the Class 8 bank for live use.

**Final status: HOLD. Do not merge/deploy as academically final.**
