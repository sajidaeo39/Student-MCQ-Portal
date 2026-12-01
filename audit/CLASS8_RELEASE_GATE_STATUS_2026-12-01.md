# Class 8 Release Gate — Recheck
**Date:** 1 December 2026  
**Repository:** sajidaeo39/Student-MCQ-Portal  
**Branch:** class8-completion-staging-20261127  
**Scope:** Class 8 only; 5,168 MCQs. This report is a staging QA record, not academic approval or a production release.

## 1. Rechecked bank integrity
The current `class8-5168-mcqs-DRAFT-HOLD.json` Library package was re-read programmatically.

| Check | Result |
|---|---:|
| Total records | 5,168 |
| English / Urdu / Mathematics / Science | 680 / 428 / 2,140 / 1,920 |
| Class number = 8 | 5,168/5,168 |
| Unique MCQ IDs | 5,168/5,168 |
| Missing question / option / explanation | 0 |
| Invalid A-D answer keys | 0 |
| Duplicate options within an item | 0 |
| Existing answer-text vs keyed-option mismatches | 0 |
| Duplicate normalized question stems within subject | 0 |
| Missing SLO IDs or month values | 0 |
| Records marked DRAFT / HOLD | 5,168/5,168 |

These checks establish data shape and consistency only. They do not establish that every answer is academically correct.

## 2. SLO / page traceability exceptions
- 300 subject/SLO/month combinations are present in the MCQ bank.
- The current JSON contains 260 records without a PDF source-page value; all 260 are Urdu.
- The current JSON contains 328 records without a printed textbook-page value; all 328 are Urdu.
- Urdu broad recurring-skill SLO IDs are reused across monthly buckets; lesson-specific mapping and individual page pinning remain unresolved.
- English reading-outcome groups remain below the 20-item target: 12 groups have five items each (180-item gap if 20 per group is required).
- The JSON `source_page_verified` field is metadata and must not be treated as independent proof of manual source verification.
- Subject-specialist review of every stem, distractor, answer and explanation remains outstanding. Known Science register/textbook wording discrepancies also require teacher resolution.

## 3. Portal staging / deployment boundary
- Staging source branch exists: `class8-completion-staging-20261127`.
- Staging integration report records 21 Class 8 JSON chunks (20 × 250 and one × 168), 5,168 rows total, and a 300-row Class 8 SLO registry.
- The staging branch is not the same as a published staging website. The repository handover identifies the public Pages URL as the live site; no separate staging URL or successful staging Pages deployment has been verified in this audit.
- Interactive browser regression has not been executed. Therefore class, subject, month, SLO, individual-test, mixed-test, scoring, review, and mobile UI behavior must not be marked passed.
- No production deployment or merge is authorized by this report.

## 4. Required closure
1. Complete source-by-source academic verification and obtain subject-specialist sign-off for all four subjects.
2. Resolve Urdu page/lesson mapping and English reading SLO coverage; do not invent page references or fabricate questions.
3. Publish an isolated staging preview and run interactive browser regression across all required selectors and test flows.
4. Approve the staging release only after the above evidence is attached. Keep live branch and all other classes unchanged until explicit release authorization.

**Release decision: DRAFT / HOLD — NOT APPROVED FOR LIVE.**
