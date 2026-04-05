INSERT INTO notes (id, title, content, note_date, understanding_level, created_at, updated_at)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'OpenClaw Overview', 'OpenClaw is an orchestration/runtime layer that helps AI assistants work with tools, sessions, files, and workflows.', '2026-04-05', 'basic', NOW(), NOW()),
  ('22222222-2222-2222-2222-222222222222', 'Knowledge Vault Idea', 'This project aims to organize personal knowledge by day, week, month, and year, then make it searchable and reflectable over time.', '2026-04-05', 'intermediate', NOW(), NOW()),
  ('33333333-3333-3333-3333-333333333333', 'AI Agent Thought', 'AI agents are useful when the problem has context, multiple steps, and ambiguity that requires reasoning.', '2026-04-04', 'intermediate', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;
