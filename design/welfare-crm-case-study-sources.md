# Welfare CRM case-study evidence

Prepared 26 October 2026 for `/engineering/welfare-crm`. This is editorial provenance, not public-facing case-study copy. Source repositories remain private. No operational records or credentials are included in the portfolio asset.

## Narrative and ownership

The case study describes full-stack engineering across the welfare backend and frontend. Attributable work was established in the preceding repository audit; this task inspected the current local implementation and manuals. It does not claim sole authorship of the entire organisational platform. The care workflow is documented in the October manual: registration, assignment, contact outcome, attendance/blessings, membership review and reporting.

## Claim-to-source mapping

| Portfolio claim | Evidence inspected | Scope |
|---|---|---|
| NestJS, Next.js, PostgreSQL, Redis | Backend README, current project manifests, local source structure | Stack, not scale or performance |
| Backend resolves branch visibility and assignment-limited records | `/Users/mac/Desktop/career/code/welfare-crm/afm-welfare-crm/src/modules/member/member.service.ts`, `findAllScoped`, `scopedChurchIds`; outreach service record-access methods | Implemented boundaries; not an independent security certification |
| Activated accounts required for new assignments | Member service assignment validation; October 7 backend changes | Current inspected implementation; no claim every historical assignment met the new rule |
| To call / Retry / Reached and callback semantics | `/Users/mac/Desktop/career/code/welfare-crm/docs/user-manual/manual-source.md`, Call Board and outcome sections | A text attempt is not labelled successful contact |
| Pastor read-only oversight; caller assignment-limited workspace | October 11 manual role descriptions and implementation scoping | Current catalogue; August role matrix is older and differs |
| Person totals differ from outreach record totals; latest record used for assignment display | `/Users/mac/Desktop/career/code/welfare-crm/afm-welfare-crm-ui/docs/QA_REPORT_2026-08-24.md`, remediation verification | Historical release behaviour and documented fixes |
| Loading ends in data/empty/error; optional directory enrichment is independent | Same QA report, Branches/Groups/Helpdesk findings and remediation | No claim every current deployment was retested in this portfolio task |
| Historical 213 people, 212 newcomers, 24 branch-team records; 21-route build | Same August 24 QA report | Dated verification dataset and historical build; not adoption, improved retention or time savings |
| Training/manual handover | October 11 user-manual source | Documented instructions; no claim of training attendance or measured adoption |

The August QA report contains both an executive remediation statement and original failed rows. The case study describes the recorded fixes and local verification without declaring all production release gates independently passed. Production status comes from the existing portfolio project record; this task does not log in to or alter the live CRM.

## Public asset

`/public/images/work/welfare-crm.svg` is a purpose-built workflow illustration, not a screenshot or reproduction of a live record. Its caption and alt text make that explicit. The illustration omits personal data and internal source URLs.

## Editorial decisions

- Lead with follow-up ownership and the observable workflow.
- Avoid percentages for retention, conversion success or time saved: no measured outcome evidence was established.
- Keep the August counts in the dated validation paragraph, not the headline readouts or Engineering card.
- Use no invented start date, public demo URL, testimonial or source-code CTA.
- A contact attempt and a reached person remain different states; membership confirmation is an authorised human action.
- Retain the current Engineering card anchor while adding the stable case-study slug and inward link.
