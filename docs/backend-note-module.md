# Backend Note Module Log

## Document Purpose

This file records the architectural decisions, implementation scope, and evolution notes of the backend Note module.

The goal is to make the project easier to review, maintain, extend, and hand over later.

Instead of letting code changes exist without explanation, this document keeps a trace of:
- what was added
- why it was added
- how it is structured
- what should be inherited
- what may need to change later

---

# Time-based Architecture Trace

## Date: 2026-04-05
## Week: 2026-W14
## Phase: Initial backend Note module scaffold
## Status: Active
## Revision: Added sample seed data initialization (`data.sql`) for local development; adjusted backend target from Java 21 to Java 17 to match local runtime; added CORS configuration for frontend development on `http://localhost:3001`

---

# 1. What was added on this date

The following backend components were introduced for the first version of the Note module:

### Domain
- `note/domain/Note.java`

### Repository
- `note/repository/NoteRepository.java`

### API
- `note/api/CreateNoteRequest.java`
- `note/api/NoteResponse.java`
- `note/api/NoteController.java`

### Service
- `note/service/NoteService.java`

### Database / config
- `resources/schema.sql`
- updated `application.yml` to initialize SQL schema automatically

---

# 2. Why this module was created first

The `Note` module is the first core domain module because the entire product depends on having a stable unit of knowledge.

In this system:
- `Note` is the basic knowledge object
- everything else grows around it later
- tags, summaries, relationships, search, review, and AI support all depend on a stable note structure

This means the project should not start with AI, summaries, or advanced dashboards before the Note model is clear.

---

# 3. Architectural structure used

The module is organized like this:

```text
note/
  api/
  domain/
  repository/
  service/
```

## Meaning of each layer

### `domain`
Contains the core business entity.

### `repository`
Handles persistence and database access.

### `service`
Contains business logic and orchestration for note behavior.

### `api`
Handles HTTP requests and responses.

---

# 4. Why this structure was chosen

This structure was chosen to avoid early code mixing.

Without this separation, common problems appear quickly:
- controller becomes too large
- business logic leaks into HTTP layer
- persistence logic becomes mixed with domain logic
- future features become hard to isolate

The current separation is intentionally simple, but strong enough for growth.

---

# 5. Current Note entity design

The first version of `Note` contains:

- `id`
- `title`
- `content`
- `noteDate`
- `understandingLevel`
- `createdAt`
- `updatedAt`

## Reasoning

### `title`
Short identity of the note.

### `content`
Main knowledge body.

### `noteDate`
Important for the time-based knowledge model of the product.

### `understandingLevel`
Allows future tracking of how deeply the user understands a topic.

### `createdAt`, `updatedAt`
Needed for audit, ordering, and future synchronization.

---

# 6. Current API scope

The first API scope is intentionally small:

- `POST /api/v1/notes`
- `GET /api/v1/notes`
- `GET /api/v1/notes/{id}`
- `GET /api/v1/notes?noteDate=YYYY-MM-DD`

## Why the API is small

Because the first goal is to create a stable end-to-end flow:
- create note
- store note
- retrieve note
- filter by date

This is enough to prove the basic system works.

---

# 7. Trade-offs made in this version

## Chosen
- simple module boundaries
- explicit DTOs
- backend-centered logic
- schema-first persistence base

## Not added yet
- update/delete endpoints
- tag relation
- pagination
- exception handling standardization
- validation error response shaping
- Flyway/Liquibase migrations
- unit tests
- integration tests
- search module
- AI integration

This was intentional to keep the first version small and understandable.

---

# 8. Maintainability risks if the project grows

If the project expands without discipline, the following risks may appear:

## Risk 1 — service inflation
`NoteService` may become too large if tagging, summarization, linking, and AI logic are added directly into it.

## Risk 2 — boundary erosion
If future code bypasses service and writes business logic in controllers, the module will become harder to maintain.

## Risk 3 — entity overload
If too many unrelated fields are added to `Note`, the entity will lose clarity.

## Risk 4 — missing module separation
Later features such as tags, summaries, and AI integration should become separate modules instead of being stuffed into the Note module.

---

# 9. Inheritance guidance for future versions

Future versions should inherit the following principles:

1. Keep controllers thin
2. Keep business rules in service layer
3. Keep persistence concerns in repository layer
4. Avoid leaking entity directly as external contract when API grows
5. Add new domain modules beside Note instead of forcing everything into Note

---

# 10. Recommended next step after this version

The next backend design step should be one of these:

## Option A
Introduce `Tag` and `NoteTag` as a separate module.

## Option B
Add frontend integration first, so the current Note module becomes visible in a real UI flow.

Recommended order:
1. frontend note create/list flow
2. tag module
3. summaries
4. search
5. AI/OpenClaw support layer

---

# 11. Version handoff note

If a future version modifies this module, it should append a new section using the same format:

```text
## Date: YYYY-MM-DD
## Week: YYYY-Wxx
## Phase: ...
## Status: ...
```

Then record:
- what changed
- why it changed
- what old assumptions were replaced
- what new risks were introduced

This ensures that later versions do not only change code, but also preserve architectural reasoning.

---

# 12. Summary of this entry

On 2026-04-05 (week 2026-W14), the backend Note module was introduced as the first core domain module of Knowledge Vault.

Its purpose is to establish the smallest stable unit of knowledge storage and retrieval, using a layered structure that supports future maintainability.

This version is intentionally minimal, but it creates the foundation for later modules such as tags, summaries, knowledge links, search, and AI/OpenClaw-assisted workflows.
