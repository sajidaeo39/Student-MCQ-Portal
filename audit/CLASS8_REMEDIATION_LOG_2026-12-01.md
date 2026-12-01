# Class 8 Remediation Log — 1 December 2026

Branch: `class8-completion-staging-20261127`

## Code fixes committed

1. **Mixed-test duplicate filtering was global across subjects.** The test builder removed a question if its normalized stem had already appeared, even when the next copy belonged to a different subject. The uniqueness key now includes the subject, preserving subject-specific selection.
2. **Practice result lacked per-question feedback.** After submission, the result panel now lists each question, the student's selected answer, the correct option/text, and the explanation where available.

## Automated browser regression added

Added `.github/workflows/class8-staging-smoke.yml`. It assembles the exact branch portal and runs Chromium checks for:
- Class 8 English individual test (9 questions);
- Class 8 mixed test (12 questions);
- scoring and per-question answer review;
- browser JavaScript errors.

Workflow run: https://github.com/sajidaeo39/Student-MCQ-Portal/actions/runs/46721464030

The workflow was observed running after setup and portal assembly. Its final result must be checked before marking browser regression passed.

## Academic issues deliberately not auto-approved

The 5,168 rows and 300 SLO records remain DRAFT/HOLD. The current audit reports 260 Urdu rows without a PDF page value, 328 without a printed textbook page, repeated broad Urdu SLOs, and incomplete English reading-outcome coverage. Those need source-page verification and subject-specialist review; generating or guessing missing page references/answers would create false evidence.

No production branch, Classes 1–7, student records, or live deployment was changed.
