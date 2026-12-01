# Class 8 Remediation & Remaining-Issues Check — 2 December 2026

Branch: `class8-completion-staging-20261127`

## Portal/code fixes and verified results

1. **Mixed-test deduplication bug fixed.** The mixed-test builder previously removed a question when the same normalized stem had appeared in another subject. The uniqueness key now includes the subject, so the 3-per-subject selection is evaluated independently.
2. **Result-review implementation checked.** The final active result renderer (`classResultHtml`) already includes per-question answer review, all four options, selected answer, correct answer and explanation. An earlier draft handler is not the active click handler; that redundant edit was reverted. The browser test now asserts the actual UI labels ("Review Answers", "Correct Answer:").
3. **Static MCQ audit workflow passed.** GitHub Actions run: https://github.com/sajidaeo39/Student-MCQ-Portal/actions/runs/46724603741
4. **Desktop browser smoke passed** for Class 8 English individual (9 questions), mixed (12 questions), scoring and review: https://github.com/sajidaeo39/Student-MCQ-Portal/actions/runs/46725392765
5. **Expanded browser regression is running** for all four Class 8 individual subjects, mixed test, SLO filters and mobile overflow: https://github.com/sajidaeo39/Student-MCQ-Portal/actions/runs/46725811520

## Data QA status

- Draft bank total: 5,168 (English 680, Urdu 428, Mathematics 2,140, Science 1,920).
- Latest structural audit: no duplicate IDs/stems, missing options, duplicate options, invalid answer keys, answer-text mismatches or missing explanations.
- The 300-row Class 8 SLO file contains monthly repetitions for recurring Urdu outcomes; 54 Urdu rows represent 33 unique Urdu SLO IDs. These are not 21 missing SLOs.
- Science: the latest verification report records 96/96 mapped IDs, descriptions and months aligned to the Class 8 register. Practical/performance outcomes still need teacher assessment and subject-specialist sign-off.
- Mathematics: the 21 flagged repeated-stem groups are template/near-repeat candidates (number-sequence variants and Venn/set-operation variants), not established exact duplicates. The bank-wide structural audit reports zero exact duplicate stems, so none were automatically deleted.

## Academic items still on HOLD

- **Urdu:** 428 MCQs; only 140 have source-page links in the final audit. The audit records 328 without an individual printed-page reference. The separate Urdu lesson audit identifies 20 lessons, 100 lesson-specific reading questions (5 per lesson), and a further 300-item coverage target. Source-page/answer verification is incomplete; no page references or questions were fabricated.
- **English:** 12 reading groups have 5 items each and are retained. Unit outcome-card transcription/crosswalk and independent subject-specialist sign-off remain pending.
- **Mathematics:** 21 near-repeat sets require manual educational review; rule-based recalculation of 95 items previously matched their keys, but this is not full specialist sign-off.
- **Science:** source OCR/page review and independent subject-specialist review remain pending; practical SLOs need practical assessment, not MCQs alone.

The original scanned textbook pages were not retrievable from the connected Drive/Library sources during this pass. Missing Urdu printed-page references and source-dependent academic checks therefore remain HOLD rather than being guessed.

## Owner decision required before changing test length

The handover has two conflicting constraints: one section says individual subject practice is 9 questions; the later owner clarification says to keep exactly 3 verified questions per approved subject. The mixed-test requirement is consistent (3 per subject: Class 8 = 12). Individual-test length has not been changed pending clarification.

## Safety

All edits are limited to the staging branch and staging test workflow. No production deployment, live student data, or Classes 1–7 were changed. Class 8 data remains DRAFT / HOLD pending academic approval and the owner decision above.
