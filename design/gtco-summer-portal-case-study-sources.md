# GTCO Summer Program Portal case-study evidence

Prepared 26 October 2026 for `/engineering/gtco-summer-portal`. This note records attribution and claim boundaries for portfolio maintenance. The public page contains no internal source links, participant records, credentials or screenshots of the live portal.

## Sources inspected

The principal dated project history is [SIWES_PROJECT_FORENSICS.md](/Users/mac/Desktop/career/code/gtco-summer/SIWES_PROJECT_FORENSICS.md), compiled 17 August 2026. It correlates local Git history with stakeholder correspondence and distinguishes facts from inferences. This portfolio task also inspected current local source and selected Git log entries, including later August/September maintenance. It did not access the original mailbox, authenticate to the production portal, or independently retest its live workflows.

Source roots:

- Backend: `/Users/mac/Desktop/career/code/gtco-summer/GTCO-SUMMER-INTERNS-PORTAL-BACKEND`
- Frontend: `/Users/mac/Desktop/career/code/gtco-summer/GTCO-SUMMER-INTERNS-PORTAL`

The forensic report records a stale GitHub mirror. The narrative relies on the available local implementation/history, rather than treating the GitHub default branch as a complete account of the delivery.

## Ownership

- Emmanuel designed and implemented the backend, integrated the team's original frontend with live APIs, and continued frontend feature development and maintenance.
- The original admin/intern UI was implemented by Victory Abiodun-Omoniyi. The May 17 integration commits replace mock authentication and browser-local data.
- Deployment automation, SAST and secret-scanning pipeline work is attributed to Josephat Eze in the project history.
- Public copy credits these as separate team contributions. It does not use commit counts as an impact measure or claim sole authorship of all frontend/deployment work.

## Claim-to-source mapping

| Claim | Evidence inspected | Boundary |
|---|---|---|
| NestJS REST API, Next.js frontend, Prisma/PostgreSQL domain model | Project history stack and data-model sections; local source structure | No inferred throughput, adoption or performance figures |
| Cohort/task setup and scheduled publication | Backend `src/tasks/tasks.service.ts`, including configurable fields, publish dates and intern queries | Describes available workflow; not a claim every programme used every feature |
| Shared authentication client with token refresh/retry | Frontend `src/lib/api.ts` | Implementation detail, not an independent security assessment |
| Reopen reviewed work and resubmit | Backend `src/submissions/submissions.service.ts`; frontend API request-changes helper; July 21–22 Git/history entries | Preserve request-changes semantics; no fabricated review-success metric |
| Reviewer feedback returned and shown to interns | Backend task query includes review fields; July 21 and July 31 history; August frontend commits | Describe the two-sided API/UI fix without claiming every comment is automatically public to every intern |
| Actual attachments uploaded and persisted | Submission service creates file records; frontend API client handles `FormData`; August 10–18 implementation history | Do not include example operational files or storage URLs |
| Timezone-aware schedule display | Frontend `src/lib/timezones.ts`; dated admin/intern schedule fixes | Describes shared conversion/formatting helpers; not exhaustive validation of all IANA/DST transitions |
| Deployment preserves live configuration | Backend `prisma/seed-schedule.ts` skips existing schedule by default; `prisma/seed-scoring.ts` uses create-only semantics | Explicit reset remains possible; no claim seeds can never alter data |
| Stakeholder testing in June; programme start on 13 July | Dated project-history chronology, referencing June 5 and July 1 correspondence | Historical production context; current live deployment not reverified |
| August maintenance and participant evidence | Local Git log; source/history records attachment previews and upload fixes | The timeline describes documented work, not a new test of the portal |

## Public narrative and assets

- Status is historical production delivery, supported by the project record of programme use. The year is 2026; no unsupported “present” end date is added.
- No user counts, measured time savings, programme-completion gains, uptime guarantees or score improvements were established, so none are claimed.
- The result describes the connected task/submission/review workflow and the engineering lessons from maintaining it.
- `/public/images/work/gtco-summer-portal.svg` is an original conceptual workflow illustration, with explicit alt text and caption. It is not a product screenshot or an official GTCO brand asset.
- Source code remains private. The only top CTA is an internal workflow anchor; no production login or private-repository link is exposed.
- Engineering and the HabariPay experience entry link to the case study. Sitemap and LLM-readable content are generated from the same case-study data.
