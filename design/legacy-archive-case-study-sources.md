# Legacy Archive case-study evidence

Prepared 26 October 2026 for `/engineering/legacy-archive`. This note records editorial provenance; it contains no archive records or credentials. No source repository is made public by this change.

## Sources

Source root: `/Users/mac/Desktop/career/code/afm-legacy`.

- `CHANGELOG.md`: June 1 baseline, grouped mobile capture, review workspaces, ordering, transcript-only TXT/DOCX/PDF exports, authenticated downloads and mobile fixes.
- Backend `app/models/document.py`: document statuses, original/processed image references, text, suggested metadata, grouped-page relationship and PostgreSQL search vector.
- Backend `app/services/document_service.py`: creation, edits, approval decisions and audit records.
- Backend `app/services/openai_service.py` and `ocr_service.py`: separate transcription/metadata prompts; reading-order instructions and structured metadata normalisation. Prompts are design intent, not proof of error-free model output.
- Backend `app/services/cv_pipeline.py`: two-page spread heuristics based on aspect ratio and centre-gutter darkness. These heuristics do not establish measured accuracy.
- Backend `app/services/job_queue.py`: persisted job status, limited processing concurrency, transient connection retries and retry-versus-reupload recovery guidance. This is not represented as a distributed durable queue or an uptime guarantee.
- Backend `app/routers/search.py`: authenticated archivist/admin access, approved-document filtering, PostgreSQL text matching and relevance ranking. No semantic/vector search claim is made. Comments and implementation differ on date filtering, so the case study does not make a specific historical-date search claim.
- Frontend `src/app/(mobile)/scan/page.tsx`: grouped capture and next-page position; desktop capture, queue, archive, search and work views are present.
- Local Git histories: later packaging, deployment and username-based access work in September 2026.

The prior repository audit established attributable contributions in both archive repositories. The public narrative uses “worked across” and does not claim sole authorship of all organisational systems.

## Scope

This case study concerns the digitisation archive, not the separate WeCA living-history museum/public storytelling implementation. It does not combine their feature sets, status or source history.

“Built” describes the implementation and labelled baseline. Production availability, archive volume, transcription accuracy and processing-time reductions were not independently measured here. The portfolio build/browser checks verify the case-study page, not the source application's live workflows.

`/public/images/work/legacy-archive.svg` is an original code-native workflow illustration. No actual historical documents, personal information or internal screenshots are reproduced. The public page includes no live archive login or private source-code link.
