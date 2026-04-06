# Knowledge Vault — Project Build Log
## Date: 2026-04-05
## Week: 2026-W14
## Type: project-build-log
## Status: active

---

# 1. What happened today

Today was the first real build day for Knowledge Vault.

The project moved from discussion and planning into actual implementation. The core focus was to create the first working foundation across backend, frontend, local database flow, and project documentation.

---

# 2. What was built

## Backend
- created Spring Boot project base
- added health endpoint
- created first domain object: `Note`
- added repository, service, controller, request/response DTOs
- added `schema.sql`
- added `data.sql`
- added local CORS config for frontend

## Frontend
- created Next.js base structure
- added notes workspace page
- added note creation form
- added note list display
- connected frontend to backend base URL
- started Tailwind CSS refactor

## Documentation
- created README with product direction
- created architecture note
- created backend note module architectural log
- created API testing collection

---

# 3. What I learned

## 1. A project needs architectural memory
If code is written without preserving why decisions were made, maintainability becomes much harder later.

## 2. `Note` is the first true core object
Without a stable note object, later features such as tags, summaries, linking, timeline, and AI assistance have no strong base.

## 3. Working flow matters more than feature count
The project does not need many features yet. It needs one stable flow that proves the system works end-to-end.

## 4. Tooling friction is real
Postman on Ubuntu via Snap created friction. This reminds me that developer experience matters, not just technical compatibility.

## 5. UI quality cannot be ignored too long
A system can be technically correct but still feel weak if the UI remains too raw. Structure and aesthetics both matter.

---

# 4. Important decisions recorded

- Project name: `knowledge-vault`
- Main stack:
  - Next.js
  - Spring Boot
  - PostgreSQL
- Java target lowered to 17 for local runtime compatibility
- Frontend local port: `3001`
- Backend local port: `8080`
- Tailwind selected for long-term frontend maintainability
- Architectural logs should be recorded by day and week

---

# 5. Current outputs

- working backend API for notes
- working local DB initialization
- working frontend notes route
- initial UI foundation
- architecture and progress logs inside project

---

# 6. What remains unfinished

- notes page UI still needs full Tailwind consistency
- no tag system yet
- no search/filter yet
- no timeline logic yet
- no weekly/monthly summary layer yet
- no AI/OpenClaw integration yet

---

# 7. Next practical step

The next concrete step should be:

1. finish UI refactor for notes page
2. make the first UX pleasant enough to use
3. then move to `Tag` and `NoteTag`

---

# 8. Reflection

Today proved that this project is no longer just an idea about personal knowledge.

It now has a real technical skeleton, a development direction, and internal memory about why it is being built this way.

That matters, because a good project is not only built with code. It is also built with preserved reasoning.
