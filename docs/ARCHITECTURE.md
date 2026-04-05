# Architecture Overview

## High-level Layers

```text
Frontend (Next.js)
    ↓
Backend API (Spring Boot)
    ↓
Database (PostgreSQL)
    ↓
Future AI/OpenClaw Support Layer
```

## Responsibilities

### Frontend
- render user interface
- create/edit/view notes
- show timeline and summaries
- call backend APIs

### Backend
- business logic
- note lifecycle management
- timeline aggregation
- search and filtering
- AI/OpenClaw orchestration in future phases

### Database
- store notes
- store tags and relationships
- store summaries and metadata

## Design Principle

The frontend should not own domain rules.
The backend should centralize knowledge logic.
The database should persist structured knowledge cleanly.
