# Knowledge Vault

A personal knowledge management system designed to capture, organize, revisit, and grow what you learn over time.

## Vision

Knowledge Vault is not just a note-taking app. It is a structured personal knowledge system that helps users:

- capture what they learn day by day
- organize knowledge by time and topic
- revisit and summarize learning progress
- connect related notes across time
- gradually build a long-term learning memory

The long-term direction is to integrate AI/OpenClaw as a knowledge companion for summarization, tagging, linking, retrieval, and review workflows.

## Problem Statement

Many learners store plans, notes, and ideas as scattered files in local folders such as `Documents/`, which becomes increasingly hard to manage over time.

As knowledge grows, users face common problems:

- notes are scattered across folders
- naming is inconsistent
- it is hard to find old knowledge
- there is no clear learning timeline
- insights are stored but not connected
- weekly/monthly reflection is missing

Knowledge Vault aims to solve this by turning scattered notes into a structured, searchable, time-based knowledge system.

## Core Value

Knowledge Vault helps transform raw notes into organized personal knowledge.

It focuses on four layers:

1. **Capture** – write down what you learned
2. **Organize** – classify by time, topic, and structure
3. **Retrieve** – search and revisit knowledge quickly
4. **Reflect** – summarize progress across days, weeks, months, and years

## Architecture

```text
User
  ↓
Next.js Frontend
  ↓
Spring Boot Backend
  ↓
PostgreSQL Database
  ↓
AI / OpenClaw Integration (future)
```

## Tech Stack

### Frontend
- Next.js
- TypeScript
- App Router
- Tailwind CSS (planned)

### Backend
- Java 17
- Spring Boot 3
- Spring Web
- Spring Data JPA
- PostgreSQL

### Infrastructure
- Docker / Docker Compose (planned)
- Environment-based configuration

## Monorepo Structure

```text
knowledge-vault/
├── frontend/
│   ├── app/
│   ├── components/
│   └── lib/
├── backend/
├── docs/
└── README.md
```

## Initial Feature Scope

### MVP
- Create knowledge notes
- Organize notes by day / week / month / year
- Tag notes by topic
- Search notes by keyword
- Browse learning history through timeline view

### V1
- Link related notes
- Add understanding level to each note
- Weekly and monthly summaries
- Topic-based filtering and dashboards

### V2
- AI-assisted tagging
- AI-generated summaries
- Knowledge relationship suggestions
- Review reminders
- OpenClaw-assisted learning workflows

## Domain Model Direction

Initial entities planned:

- `Note`
- `Tag`
- `PeriodSummary`
- `NoteLink`
- `ReviewItem`

## Recommended Database Direction

### Note
- id
- title
- content
- noteDate
- weekKey
- monthKey
- yearKey
- understandingLevel
- createdAt
- updatedAt

### Tag
- id
- name
- slug

### NoteTag
- noteId
- tagId

### PeriodSummary
- id
- periodType (DAY/WEEK/MONTH/YEAR)
- periodKey
- summary

### NoteLink
- id
- sourceNoteId
- targetNoteId
- relationType

## API Direction

### Notes
- `GET /api/v1/notes`
- `GET /api/v1/notes/{id}`
- `POST /api/v1/notes`
- `PUT /api/v1/notes/{id}`
- `DELETE /api/v1/notes/{id}`

### Tags
- `GET /api/v1/tags`
- `POST /api/v1/tags`

### Timeline
- `GET /api/v1/timeline/daily`
- `GET /api/v1/timeline/weekly`
- `GET /api/v1/timeline/monthly`
- `GET /api/v1/timeline/yearly`

### Summaries
- `GET /api/v1/summaries/{periodType}/{periodKey}`

## Frontend Direction

Initial screens planned:

- Dashboard
- Notes Workspace
- Daily Notes
- Timeline
- Topics / Tags
- Summaries

## Local Development

### Backend
```bash
cd backend
./mvnw spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev -- -p 3001
```

## Environment Variables

### Backend
- `SPRING_DATASOURCE_URL`
- `SPRING_DATASOURCE_USERNAME`
- `SPRING_DATASOURCE_PASSWORD`

### Frontend
- `NEXT_PUBLIC_API_BASE_URL` (default local backend: `http://localhost:8080`)

## Roadmap

### Phase 1
- Base monorepo setup
- Backend health check
- Frontend home page
- Basic README and docs

### Phase 2
- Note CRUD
- PostgreSQL integration
- Timeline queries
- Tagging

### Phase 3
- Weekly/monthly summaries
- Search and filtering
- Better dashboard

### Phase 4
- AI/OpenClaw integration
- Smart summaries
- Knowledge linking
- Review and recall workflows

## OpenClaw Integration Direction

OpenClaw will not be the storage layer. It will act as an intelligent assistant layer on top of the knowledge system.

Potential roles:
- summarize notes
- tag notes automatically
- suggest related knowledge
- generate weekly/monthly reviews
- support reflection workflows
- help organize scattered knowledge into structure

## Production-minded Principles

- keep business logic in backend
- keep frontend focused on user experience
- keep database normalized and queryable
- design for gradual AI integration instead of AI-first overengineering
- favor clean domain modeling over premature complexity

## Status

Current stage: **base project scaffold + production-ready README direction**

## Authoring Note

This project is intended to evolve from a personal pain point:
scattered local notes becoming difficult to manage over time.

That makes it a strong candidate for both a meaningful personal tool and a future product direction.
