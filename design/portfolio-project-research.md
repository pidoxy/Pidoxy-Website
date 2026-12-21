# Portfolio project and repository research

Research date: 26 October 2026. Prepared for Emmanuel Idoko (Pidoxy).

## Recommendation

Make your enterprise engineering as visible as your research and hackathon work. Keep the homepage selective, give substantial systems their own case studies, and put the rest in a searchable archive. Several repositories belong to the same product and should share one entry.

The strongest missing stories are the fraud platform, GTCO Summer Programme Portal, Lighter Plus, F316 Talent Network, MindWell Atlas, the AFM Legacy Archive, and your cloud engineering projects. Habuni, TagIT, HealthCloud, the church finance prototype and your teaching software add useful breadth.

This is a research and implementation brief. No public site content, repositories, profiles, or deployments were changed.

## Scope and evidence

- Enumerated **403 repositories accessible to your authenticated GitHub account**. These include organisation repositories that are accessible through membership; access does not establish that you worked on them.
- Of these, **203 are under `pidoxy`: 155 public and 48 private**. The public set contains 91 original repositories and 64 forks. Across public and private repositories you own, 133 are originals and 70 are forks.
- Checked default-branch commit history against your GitHub account for all 403. **213 repositories contain attributable history; 55 are outside your namespace.** These are repository counts, with mirrors, forks and successive versions counted separately. They are not project counts or measures of contribution size.
- Inspected **224 available root README/file-inventory records**, covering original owned repositories and attributable collaborations, plus selected implementation files, local project source and research artifacts, the current portfolio data and routes, registered Codex projects, and recent chat summaries.
- Produced a companion repository inventory with one row per accessible repository and a grouped project catalogue. The inventory distinguishes ownership, attributable history, forks, private source, proposed placement and unresolved identities.

**Limits:** this is not a line-by-line audit of every codebase. A commit can be a merge or documentation change, and fork history can inherit the same commits. A zero result does not rule out work on another branch, under another email/account, through squashed commits, or outside GitHub. GitLab-only work is represented where local source was available; there was no account-wide GitLab inventory. Live demo journeys were not comprehensively retested. Project dates, awards, production use and business impact are retained only at their existing evidence level.

The portfolio recommendations below are editorial judgements based on these sources. They are not findings that a product has been independently validated or deployed.

## How the site should organise the work

Keep the existing Research, Engineering, and Speaking/Teaching structure. It already fits your profile. Within Engineering, use:

| Collection | What belongs here | Presentation |
|---|---|---|
| Selected systems | AidCare, fraud platform, GTCO portal, Lighter Plus; F316 once your role is described | Substantial case studies, with ownership and a concrete workflow |
| AI products and experiments | Virtue Foundation, Kinetix, ResearchOS, KRONOS, InvoiceMatch, CodeSwitch | Cards with a demo and a short technical explanation |
| Platforms and community infrastructure | Welfare CRM, AFCF reporting/library, legacy archive, youth platform, Habuni | Product families; avoid a card for every service |
| Research software | RGCA, RadWatch, VAMAE implementation, flood mapping, MindWell, bias evaluation | Research pages or technical notes with methods, evaluation and limits |
| Earlier work and contributions | Cloud capstones, Zuri Chat, web3 work, early hackathons, client websites | Compact archive and contribution entries |

Separate **context** (employment, research, hackathon, teaching, client, coursework) from **status** (prototype, deployed, maintained, archived, in progress). Your current “In Production” section also contains an academic search engine; its section title presently implies more than the contents establish.

Suggested homepage selection: When Retrieval Hurts, SharpXR, AidCare, one enterprise system, Amala Atlas, and Virtue Foundation. Link VAMAE prominently from Research. If research applications are the main audience, retain all three papers on Home and add a separate enterprise-work strip rather than removing a paper. Six featured items is an editorial recommendation, not a technical limit.

## First projects to develop into portfolio stories

### 1. Fraud detection and investigation platform

**Current coverage:** one general HabariPay employment card does not communicate this work.

**Evidence:** local FastAPI source and current README at `/Users/mac/Desktop/career/fraud-ai-service`, earlier source under `code/habari-fraud`, and attributable history in service/frontend repositories. The current README distinguishes rules-based decisions, unavailable-model fallback, ML shadow mode, training input validation, point-in-time features and chronological holdouts.

**Portfolio angle:** how a transaction becomes an explainable operational decision, and how analysts investigate it. Focus on tenant boundaries, fast rule evaluation, features, case state transitions, maker-checker review, auditability and controlled model introduction.

**Draft card:** “Contributed to a multi-tenant fraud prevention and investigation platform, connecting transaction rules, risk features, analyst workflows and audit trails. The ML integration preserves rules-based decisions when a usable model is unavailable and supports shadow-mode evaluation.”

**Case-study assets:** a sanitised architecture diagram; a synthetic transaction moving through allow/review/block; a case lifecycle; a short account of the specific modules you owned. Label any benchmark by workload and environment. Do not convert the README's sub-5ms rule-evaluation statement into an end-to-end latency claim. Do not claim fraud-loss reductions or a production-trained model without measured evidence.

**Placement:** `/engineering/fraud-platform`, related to HabariPay on About. Source remains private; a useful public case study does not require a source link. Select public-facing details consistent with your employer's disclosure terms.

### 2. GTCO Summer Programme Portal

**Current coverage:** missing as a named system.

**Evidence:** two local repositories and `code/gtco-summer/SIWES_PROJECT_FORENSICS.md`. The forensic record distinguishes your backend architecture, frontend integration and maintenance from a teammate's base frontend and another teammate's deployment pipeline. It also records that the GitHub mirror trails the authoritative GitLab history.

**Portfolio angle:** turning a changing multi-role learning and mentorship programme into a working system. Show one intern-to-manager-to-admin workflow: task assignment, submission, review and scoring, with mentorship, curriculum and capstone context.

**Draft card:** “Built the backend and integrated key frontend workflows for GTCO’s Summer Programme Portal, covering intern tasks, mentorship, curriculum, submissions, scoring and programme administration. Continued evolving the platform as stakeholder requirements changed.”

**Assets:** role matrix; a task/submission sequence; an annotated schema excerpt; a requirement-to-release example; synthetic screenshots. Credit the base frontend and CI/CD contributions explicitly. Repository model and route counts demonstrate scope, not user impact.

**Placement:** `/engineering/gtco-summer-portal`, linked from the HabariPay experience entry. Use the local/GitLab record for attribution, rather than treating the stale GitHub mirror as complete.

### 3. Lighter Plus

**Current coverage:** missing. Four repositories represent one platform.

**Evidence:** local backend, client, finance and hub repositories; backend module structure includes identity, church hierarchy, finance, customer management, audit trails and document library. Attributable default-branch history is substantial in backend and client. The separate finance/hub histories did not return attributable commits in this check, so do not imply you independently built all four surfaces.

**Portfolio angle:** organisation hierarchy and financial workflows under scoped permissions. This is strong evidence of enterprise application engineering beyond AI demos.

**Draft card:** “Contributed to Lighter Plus, a church administration and finance platform, with backend and client work spanning organisational hierarchy, permissions, financial workflows and auditability.”

**Assets:** a fictional hierarchy; one budget or collection-to-report workflow; an explanation of how access changes by organisational scope; a sanitised acceptance scenario. Verify live deployment and your exact finance responsibilities before using stronger wording.

**Placement:** `/engineering/lighter-plus`. Treat the four repositories as implementation surfaces, not four achievements.

### 4. F316 Consulting and Talent Network

**Current coverage:** missing.

**Evidence:** attributable history in both team repositories and a substantive product requirements document. The PRD describes a consultancy surface and a talent network sharing a Next.js deployment, domain routing, authentication and a Convex backend, with matching, scheduling and onboarding workflows. A PRD describes intended/current product scope; it does not prove your ownership of every feature.

**Portfolio angle:** a platform with several audiences and connected hiring workflows. Identify your work through selected commits/PRs before drafting a broad role claim.

**Safe draft:** “Contributed to F316’s consulting and talent platform, which connects a public consultancy website with talent, company and administrative workflows.”

**Assets:** two-surface architecture; one feature you delivered; before/after workflow; clear team credits. Verify which repository/deployment is canonical and whether AI matching is demonstrated or specified.

**Placement:** `/engineering/f316` after ownership detail is recorded. It is a strong candidate, with a more substantial contribution record than many projects currently listed.

### 5. AFM WECA Welfare CRM

**Current coverage:** existing detailed card, no case study.

**Evidence:** local NestJS and Next.js repositories and attributable history in both. The current card lists registration, assignments, follow-up, attendance, reporting and role scopes.

**Portfolio angle:** show the workflow replacing spreadsheet coordination: register a newcomer, assign responsibility, record a follow-up and review outcomes. Discuss branch scope and the practical effect of permissions.

**Draft card:** “Built and maintained branch-aware workflows for newcomer registration, assignment, follow-up and reporting, with role-based access for welfare teams and administrators.”

**Assets:** anonymised journey and assignment states; one permissions decision; a real maintenance issue and its resolution. The existing 213 people / 212 newcomers / 24 branch-team figures are a validation snapshot, not measured growth, retention or a universal usage total.

**Placement:** `/engineering/welfare-crm`, under organisational platforms.

### 6. AFCF reporting portal and digital library

**Current coverage:** one combined card; several old/new repositories and supporting services.

**Evidence:** local portal v3 and library code; attributable history in old/v2/v3 portals, library, populator and related organisational repositories.

**Portfolio angle:** evolve the reporting system over time. The reporting portal and publishing library can share an overview, with their separate workflows explained underneath. Supporting authentication/mail/member services are architecture dependencies unless your own contribution is established.

**Draft card:** “Developed reporting and digital-library workflows for AFCF, bringing chapter submissions, administrative review and document publishing into a shared online process.”

**Assets:** chapter submission to national report; publishing flow; one migration lesson. Existing 500+ users and 75% time reduction need a dated measurement source and denominator before appearing as headline readouts.

**Placement:** `/engineering/afcf-platform`. Keep old versions inside its timeline. The owned repository named `afcf-portal-be` has a TodoSay README, so establish identity from implementation rather than its name.

### 7. AFM Legacy Archive and WeCA living-history experience

**Current coverage:** absent from Engineering despite substantial source.

**Evidence:** local archive frontend/backend, OCR and image-processing services; separate living-history repository with a content schema, validation, source ledger, archive browser and optional 3D scenes. A separate `church-legacy` implementation also exists.

**Portfolio angle:** two connected but distinct jobs: digitising source material and presenting sourced history. The archive pipeline includes page capture, spread detection, OCR, review and search. The public experience turns verified material into chapters and chronology.

**Draft card:** “Built tools for digitising and exploring historical material, including an OCR-assisted archive workflow and a source-aware living-history website.”

**Assets:** an example you have permission to display; original scan → split pages → OCR → reviewed record; source-verification UI; a short browsing recording. Attribute supplied historical content and design assets. Do not merge all implementations into one shipped product without establishing their relationship and current status.

**Placement:** one family overview with separate archive and public-history sections; split into two case studies if each has enough independently demonstrated work.

### 8. MindWell Atlas and mental-distress analysis

**Current coverage:** missing.

**Evidence:** local analysis and Next.js implementations; the analysis README identifies collaborators and CDC PLACES 2025 data. It explicitly says the recorded R² of 0.72 and RMSE of 0.53 percentage points came from one state-level 80/20 split, and documents a county-key correction.

**Portfolio angle:** bringing statistical analysis to a usable decision-support interface, while making the model's limits visible. Show county selection, indicators, drivers, scenarios and methodology.

**Draft card:** “Co-developed a Maryland mental-distress analysis and dashboard using CDC PLACES data, translating population-level indicators into county views and scenario exploration for non-technical users.”

**Assets:** data lineage diagram; a county view; a clearly labelled scenario; evaluation protocol. Describe the model as cross-sectional estimation, not forecasting or causal evidence. Do not imply the state-level test score validates county predictions. Regenerate affected county results with the corrected FIPS/state/county key before presenting them.

**Placement:** `/engineering/mindwell-atlas`, with a Research cross-link for methodology. Credit all named collaborators.

### 9. AidCare and CodeSwitch

**Current coverage:** AidCare is the only engineering project with a full case study. CodeSwitch is missing as a distinct experiment.

**Evidence:** current Engine monorepo, earlier application repositories, curated CodeSwitch package, benchmark report and public product. Several repositories are deployment derivatives or earlier prototypes; do not count them as separate products.

**Improve the AidCare case study:** name the precise consultation/referral workflow, explain grounding and fallback decisions, and show a synthetic example. Distinguish available functionality from clinical validation and actual field adoption. “Five languages” is a product-support statement, not evidence of equal evaluated accuracy across them.

**CodeSwitch draft:** “Built a provider-independent speech benchmark and voice-driven triage workflow for Nigerian code-switched speech, measuring transcription errors alongside preservation of downstream triage information.”

**Evaluation limit:** the recorded comparison is one consented synthetic Pidgin–English clip. Three providers were measured; a fourth was unavailable. Treat it as harness validation. Do not present it as a representative language benchmark, provider ranking or clinical safety study.

**Placement:** CodeSwitch inside `/engineering/aidcare` plus a Research experiment note if expanded. Keep AidCare Copilot's Cavista hackathon demo distinct from the current AidCare product. The `impaired` repository corresponds to AccessLearn evidence, not Amebo.

### 10. Cloud Warriors capstones

**Current coverage:** NexaScale apprenticeship in experience, but little inspectable project evidence.

**Evidence:** public canonical project READMEs and attributable history. Project 1 covers AWS/Terraform networking; project 2 an Azure container delivery pipeline; project 3 containerised microservices with Kubernetes/AKS.

**Portfolio angle:** one progression from infrastructure provisioning to repeatable deployment and orchestration. Show your specific changes and team context; do not label a shared capstone as independently architected.

**Draft card:** “Contributed to three NexaScale cloud capstones spanning Terraform-based AWS infrastructure, container delivery on Azure, and microservice deployment with Kubernetes/AKS.”

**Placement:** `/engineering/cloud-capstones`, compact unless targeting infrastructure or production-engineering roles. Diagrams and recorded outputs can outlast discontinued cloud demos.

## Other strong additions and upgrades

| Project | Inclusion recommendation | Evidence and completion needed |
|---|---|---|
| Habuni / StudentPay | Add a payments-product card; explain collectors, payment links, receipts and payouts | Owned StudentPay README documents Next.js, Prisma, NextAuth and Paystack. There is also attributable work in the team Habuni repo. Establish which product/version shipped and your role. Use test transactions for the demo. |
| TagIT | Add an applied-AI automation card | README describes CleanCloud order retrieval, AI garment identification and tag printing. Demonstrate a synthetic order through identification and print output; verify deployment and operational use. |
| Church finance portal | Add as a prototype, separate from Lighter Plus | React/Vite, Express, Prisma/SQLite; budgets, collections, payment approvals and reports are documented. Do not assume this is the same product as Lighter Plus or that it was deployed. |
| HealthCloud | Add a healthcare-hackathon archive entry, or a short product card | Public BioTrio/Cavista 2025 repo describes FastAPI, Groq, SQLAlchemy and React medical reporting; attributable history exists. Explain your contribution and how this differs from later AidCare work without asserting an unverified lineage. |
| KRONOS | Promote from one-line archive to an AI-products card | README documents Spitch voice capture, Gemini task extraction, deterministic PuLP scheduling and Monte Carlo stress tests. Show a schedule under a changed constraint. Avoid its README's “no hallucinations” language: schema compliance does not guarantee truth. |
| LeetCode Assessor | Add a prototype card under teaching tools | README documents cohorts, submissions, Gemini grading and a heuristic fallback. Demonstrate a rubric and human review; do not claim trustworthy assessment solely because model grading is available. |
| Colony Orders | Link directly from AI Colony teaching; optionally add a teaching-tools card | Current public repository has Python/FastAPI and JavaScript/Express implementations with a shared contract, ADRs and tests. Local copy is older. Explain the teaching exercise, rather than presenting it as a real commerce deployment. |
| Leak Desk | Keep attached to the SysConf talk; add an archive link | A small, documented public teaching demo. A standalone headline product would give it disproportionate weight. |
| Youth/YDD websites, entrepreneurship portal, IYC scheduler and trivia | Add a community-platform family with named contribution examples | Attributable history exists across these repositories. Show concrete features, such as publishing, reporting, scheduling or server-side scoring; the repository family does not establish ownership of every organisational service. |
| October Rally | Add an event-operations archive entry or a feature in the community family | Local metadata documents registration, rosters, attendance uploads and a dashboard; attributable migration to Turso/libSQL and Vercel Blob. No participant or time-saving figures verified. |
| Graceworth Musical Institute | Add to client-work archive with domain migration as the engineering story | SEO migration guide documents canonical metadata, redirects, sitemaps and deployment options. The guide's checklist is not proof every production migration task completed. |
| IETECH and NGO client website | Add short client-work entries once the client, brief and contribution can be stated | IETECH description identifies the company; NGO app routes show organisation, founder, donation and account pages. Do not infer a completed payment integration from a Donate route. |
| Zuri Chat | Expand the existing experience entry into one contribution story | Profile history and documentation/channel/workspace forks support investigation. Link your specific PRs or contribution branches; the owned `ZuriChatApi` root contains only an HTML file and cannot alone prove the full lead role. |
| Naija Nutri Hub | Add to an open-source contributions list | Public project and attributable commits exist. Link the actual change and its effect; do not claim the entire nutrition model/application. |
| LinkGad and PhishPaddy | Add a security-project pair or archive entries | LinkGad README describes reputation analysis; PhishPaddy has a model artifact and application code. Establish their relationship before combining them. Demonstrate held-out evaluation before showing accuracy or implying a safety guarantee. |
| SHEMS | Add an academic systems/simulation entry | Local Python/Flask/SQLite simulation, API, tests and Next.js dashboard exist. State that sensors and time are simulated unless hardware operation is separately demonstrated. The separate Smart-building default page is a scaffold, so it should not stand in for SHEMS. |
| Maker-checker / Process Maker | Add as a training prototype or an earlier-work note | Scope and architecture documents exist. Verify implemented backend transitions against proposed KYC, refunds and fraud workflows before listing all proposed capabilities as complete. |
| Facial-recognition bias evaluator | Add a Research experiment card | Streamlit code loads FairFace and demographic slices. Show real evaluation outputs, sampling and definitions; do not treat randomly generated/demo values as measured fairness results. |
| African Folktale Storyteller | Upgrade the archive entry with a recording | Expo/React Native/Firebase implementation exists. Show one complete story-to-audio journey and document languages actually demonstrated. |
| ElectriVest / Meta hackathon | Add a prototype/archive entry after extracting the brief | Repository contains a video, PDF and experiment folders. Present the actual demonstrated interaction, not an inferred production product. |
| MLB multilingual digest | Add an AI-experiment archive entry | README outlines fan preferences, sports data, multilingual summaries and distribution. Verify which steps execute; it currently reads partly as a proposed workflow. |
| Donto | Add an early social-impact prototype entry | Implemented routes include fundraising requests, donations, profiles, articles and administration. Verify backend/payment integration and the exact intended audience before fuller copy. |
| Facebook MCN frontend | Hold for product identity and role; then a collaboration entry | Substantial attributable history and a React/Redux application exist, but the README does not explain the business. The repository name does not establish work for Meta/Facebook. |

## Existing work that should stay, with better evidence

| Project | Action |
|---|---|
| When Retrieval Hurts / RGCA | Keep the paper as the primary Research story. Put the code link on the paper page as well as Open Work. Explain controlled no-retrieval/retrieval/mismatch comparisons and the study population behind every percentage. RGCA is supporting research software, not a fourth paper. |
| SharpXR | Keep the publication, author order, actual paper figure and public code. Describe your individual work; a second-author position does not itself define which experiments you ran. |
| VAMAE | Keep the paper and add its public code once documented. The local mini-run is a sanity demonstration, not the published benchmark. Make this distinction explicit. |
| RadWatch | Keep as work in progress. Show data protocol, patient-level splits and baseline comparison only at the level actually completed. A good proposal is not a completed progression model. |
| Blind Spots of Frontier Models | Narrow the display title/description to a ten-probe Qwen3-0.6B-Base evaluation. The published dataset is small and tests a base model, so “frontier models” overstates the demonstrated scope. Check ambiguous ground truth, particularly pronoun coreference, before deriving error rates. |
| Flood-mapping super-resolution | Keep, with a versioned experiment story. Updated technical notes report positive SupResDiffGAN results; older CSV/JSON artifacts show a different negative diagnostic run. Link each claim to the right run. Details below. |
| Virtue Foundation Intelligence Platform | Keep and develop a case study around traceable facility extraction, agent routing and healthcare-gap analysis. Treat the 797 records as dataset size, and the detected gaps/anomalies as outputs under your definitions, not independently established public-health facts. |
| Amala Atlas | Keep as a featured award-winning product. Link the canonical `gdg-lagos/amala-atlas` repository, describe your team-lead contribution and show discovery, submission and moderation. |
| Kinetix | Keep, with a sequence from webcam frame to analysis to spoken feedback. Consolidate alternate implementations. Describe it as an experimental coach; injury prevention or clinically reliable biomechanics is not established by the demo. |
| ResearchOS / AI Scientist | Keep the existing card, but repair its empty root README before making it a primary code example. Explain what is automated and what a researcher reviews. Do not imply autonomous validated discovery from workflow scaffolding. |
| InvoiceMatch.AI | Keep, link the canonical team repository and demonstrate a sanitised invoice-to-payout mismatch. Show parsing/matching limits. No reconciliation-accuracy or cost-saving metrics were verified. |
| FinBuddy | Keep as a prototype or move to archive until there is a good demo and README. Its current README is only a hackathon heading. Explain grounding and refusal/fallback behaviour without suggesting validated financial recommendations. |
| Amebo | Keep the accessibility-map project and external award evidence. Do not link `impaired` as its code: that repository contains AccessLearn artifacts. Find Amebo's own source/demo before adding a code CTA. |
| AccessLearn | Keep the accessible-learning product and clearly credit the student team you mentored. Source includes React/TypeScript, Capacitor and mobile build material, adding useful platform detail beyond the current feature list. Validate supported accessibility journeys before claiming conformance. |
| PheraCAM | Keep the award/demo, with team credits. The current >95% accuracy and <150ms figures need a dataset, hardware, measurement method and source; present them as historical prototype figures only if verified. Do not infer an edge implementation from a React demo alone. |
| Campus Thrift Books | Keep; correct or qualify the stack. Public root documentation points to Flutter/mobile. Inspect any separate web implementation before retaining React as the whole-project stack. |
| Medity | Keep as an earlier healthcare application. Distinguish original implementation from forked datasets/templates. Repository metadata and portfolio use different Netlify URLs; verify the canonical link before updating it. |
| Modern Search Engine | Keep and add a synthetic document-search recording. It is a team academic .NET project. Verify “distributed,” sub-second responses and 10,000+ documents with source/benchmarks instead of repeating README adjectives as measurements. |
| Wema Wiki / recommendation work | Keep as experience with a sanitised workflow narrative. No new internal repository evidence was found in this sweep. Distinguish shipped work, your contribution and research/analytics tasks; avoid adding unverified user counts. |

## Flood-mapping evidence that needs reconciliation

Two source sets are present:

| Record | Baseline mean IoU | SR mean IoU | Baseline flood mIoU | SR flood mIoU | Interpretation |
|---|---:|---:|---:|---:|---|
| Older `ACVSS_FINAL_RESULTS_BRIEF.md` and `spacenet8_master_condition_comparison_real_sr.csv` | 0.2154 | Phase 1: 0.1842; Phase 2: 0.1863 | 0.06172 | Phase 1: 0.01944; Phase 2: 0.00027 | Diagnostic real-SR run degraded segmentation; incomplete Phase 1 matching is also documented |
| Updated `TECHNICAL_PROJECT_EXPLAINER.md` and `HIGH_PANEL_QA_PREP.md` | Original LR: 0.175692 | SupResDiffGAN: 0.218492 | 0.061924 | 0.068924 | Later documented comparison reports gains over original LR and bicubic |

The second table supports approximately **24.4% relative mean-IoU improvement** and **11.3% relative flood-mIoU improvement** over its Original LR baseline. Those are relative changes, not percentage-point gains. Flood macro F1 changes from 0.115783 to 0.137711 in the same notes.

The updated explainer explicitly distinguishes the earlier negative diagnostic from the later positive run. However, the saved raw CSV inspected here still represents the older run. Before strengthening the portfolio claim, attach the later run's actual metric export, test manifest, checkpoint/configuration and coverage record. Do not silently compare baselines across these two experiments.

Until that evidence is attached, a defensible short description is: “Built an end-to-end satellite enhancement, flood-segmentation and risk-ranking pipeline, comparing learned SR with low-resolution and bicubic inputs. The experiments examine when enhancement preserves the information needed for downstream mapping.”

## Early work and archive policy

Use a compact archive rather than dozens of equally prominent cards. Each named entry should have year, context, one-sentence purpose, your contribution, status and its best surviving evidence.

- **Hackathon history:** Coffee_Break, Foodify/Refoodify, HTFGame, InSight, Coeus, PositiviTea, TodoSay, Take On Squad and the folktale storyteller. Deduplicate repeated Coeus submissions and Foodify/Refoodify implementations. Coeus is a memory-training game prototype; do not imply demonstrated prevention or treatment of Alzheimer's disease. PositiviTea is a mental-health information/quotes browser-extension prototype, rather than a validated care service.
- **Web3:** decentralised voting, Nestcoin bulk distribution, 0xLib, Deceentradrive, DecentraDoc, token/NFT exercises and Blockgames. Name the contribution and distinguish a tutorial from original team work. Legacy Rinkeby links are historical artifacts; a source link or recording is a more useful portfolio destination. DecentraDoc's README team credits omit your name despite attributable history; describe the specific contribution instead of claiming original authorship.
- **Client and frontend work:** Graceworth, IETECH, NGO client, Donto, Hotel Bami/HNG facilities work, GenZTechies, Shoppies, Fun with GPT-3, recipe/chat applications and the CGPA calculator. Give the strongest two a short story; the remainder can be compact archive rows.
- **Training/coursework:** AWS flower classifier, DSA work, banking/sorting assignments, C/Java/Visual Basic exercises, Flutter word-pair generator, CSS and Django tasks. Connect these to apprenticeships or education rather than presenting each exercise as a major product.
- **Unresolved names:** `blocafrica`, `fsi`, `sp-hackathon`, `smart-cis`, `shudibot`, `gunshotApp`, and generic API/random/next-project repositories require an identity, purpose or concrete output. Preserve them in the research inventory; do not invent a portfolio story from the name. The inspected FSI frontend and Smart-building landing page are scaffolds.
- **Forks and libraries:** a fork alone is not a contribution story. Link an authored change or merged PR when one exists. Local Omni3D, PyTorch3D, Detectron2 and SupResDiffGAN checkouts are dependencies/research resources, not evidence that you authored those upstream systems.

## Implementation plan for this repository

| File | Proposed change | Why |
|---|---|---|
| `data/projects.js` | Add verified product families; introduce context and actual status; stop categorising every system as in production | Makes substantial work discoverable without overclaiming readiness |
| `data/caseStudies.js` | Add fraud platform, GTCO portal, Lighter Plus, Welfare CRM, legacy archive and MindWell narratives in that order; add F316 after role detail | The existing case-study template can already render more projects |
| `pages/engineering.js` | Derive the case-study slug set from `caseStudies` instead of hard-coding only AidCare; keep the main list curated and expand the compact archive | Adding case-study data alone currently does not make the matching card link inward |
| `data/home.js` | Balance selected research with an enterprise system, or add a short enterprise-work strip | Current selected work has three papers, AidCare and two hackathons, but no named enterprise system |
| `data/publications.js` | Add RGCA and VAMAE code links to their paper entries; narrow blind-spots copy; link expanded experiments | Makes research claims inspectable from the publication page |
| `data/teaching.js` | Link Colony Orders and selected assessment/demo assets from the relevant teaching programme | Shows what you made for learners alongside curriculum descriptions |
| `data/experience.js` | Replace broad employer copy with precise responsibilities and links to sanitised case studies | Prevents the reader from having to infer enterprise work from a job title |
| `scripts/generate-seo-files.mjs` | Verify generated sitemap and LLM-readable content after new case studies are added | It already discovers `caseStudies` keys; retain this single source of truth |

These are proposed edits, not changes made by this research task. Do not create dead case-study routes just because a project has a slug. The actual dynamic route uses `caseStudies` keys with `fallback: false`.

### A reusable project record

Each substantial entry needs: title, stable slug, product family, context, actual status, dates, role, collaborators, problem, your owned work, two or three engineering decisions, result, evidence links, one useful visual, limitations and a related project/talk.

Use measurable outcomes only when their source is recorded. Otherwise, show an observable result: a valid submission progresses through review, an incorrect role is denied access, an invoice mismatch is surfaced, or a published artifact can be retrieved. A result does not have to be a percentage.

### Suggested rollout

1. **Correct evidence and navigation:** resolve flood-run provenance; document Campus Thrift Books' stack; narrow blind-spots and CodeSwitch claims; replace the hard-coded case-study set when implementing additions.
2. **Add enterprise depth:** prepare fraud-platform and GTCO-portal case studies with sanitised artifacts and clear attribution. Follow with Lighter Plus and Welfare CRM.
3. **Add underrepresented breadth:** F316, MindWell, archive/history, Habuni and TagIT; link teaching and cloud artifacts from existing sections.
4. **Finish the archive:** name early hackathons, client work, web3 experiments and contribution examples. Keep generic exercises and unmodified forks out of the principal grid.
5. **Align GitHub:** pin a small set that matches the site, such as RGCA, Amala Atlas, Virtue Foundation, a documented cloud capstone and Colony Orders. Include SharpXR through a contribution link where appropriate. Public research software should have a clear README before it becomes a featured source link.

## Registered projects that are context rather than additional products

The registered Portfolio and Resume projects are presentation/application workspaces; do not count them as separate software products. Research Applications and most Acad material belong under education, research process or selected public writing. Investments and Reform had no substantive local project files to establish a portfolio entry in this sweep. SysConf/Sysconf/SysConf Talk are one speaking/teaching context with multiple preparation folders. Church Legacy is an umbrella for archive and public-history work already discussed. AI Colony and Consulting Club are teaching/leadership contexts with their own artifacts. VAMAE and RGCA belong under their research stories. Duplicate Habari-fraud registrations should collapse to one product family.

## Sources and practical presentation guidance

The primary portfolio evidence is the implementation, project documentation, attributable history and saved artifacts described above. Public sources worth retaining alongside the project records:

- [GitHub's profile and résumé guidance](https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume) recommends selecting a small set of relevant projects, explaining them in READMEs, and including demos, setup and testing instructions. This supports curating the portfolio rather than mirroring all repositories.
- [Microsoft's engineering trade-study template](https://microsoft.github.io/code-with-engineering-playbook/design/design-reviews/trade-studies/template/) connects a problem and constraints to evidence, alternatives and a decision. Use that structure for the engineering-decisions section of a case study.
- [Your Devpost portfolio](https://devpost.com/pidoxy) provides hackathon context and lists 13 projects, 23 hackathons and 10 achievements in the search-indexed snapshot retrieved during this audit. The direct page fetch failed; these counts are profile statistics, not an exhaustive count of your work.
- [Your published blind-spots dataset](https://huggingface.co/datasets/Pidoxy/Blind_Spots_of_Frontier_Models) identifies the ten-row Qwen3-0.6B-Base probe set, supporting the narrower portfolio description.
- Public canonical source examples: [Amala Atlas](https://github.com/gdg-lagos/amala-atlas), [Virtue Foundation](https://github.com/pidoxy/hacknation), [Colony Orders](https://github.com/pidoxy/ai-for-se-starter), [HealthCloud](https://github.com/Cavista-Hackathon-2025/healthcloud), [Cloud Warriors 1](https://github.com/NexaScaleHQ/cloud-warriors-project-1), [Cloud Warriors 2](https://github.com/NexaScaleHQ/cloud-warriors-project-2), [Cloud Warriors 3](https://github.com/NexaScaleHQ/cloud-warriors-project-3).

The private repository inventory is saved separately from the website repository. It includes attribution links for your review, not instructions to expose those links on the public site.

Companion artifacts: [complete repository inventory](/Users/mac/.codex/visualizations/2026/10/26/01a178c6-fd8b-79a2-bf8c-94d2a24736d8/portfolio-research/repository-inventory.csv), [79-family project catalogue](/Users/mac/.codex/visualizations/2026/10/26/01a178c6-fd8b-79a2-bf8c-94d2a24736d8/portfolio-research/project-catalogue.md), and [audit counts](/Users/mac/.codex/visualizations/2026/10/26/01a178c6-fd8b-79a2-bf8c-94d2a24736d8/portfolio-research/audit-summary.json).
