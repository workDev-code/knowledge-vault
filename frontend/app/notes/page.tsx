"use client";

import { useEffect, useMemo, useState } from "react";
import {
  createNote,
  getNotes,
  type CreateNotePayload,
  type Note,
} from "@/lib/api/notes";
import { NoteForm } from "@/components/notes/NoteForm";
import { NoteList } from "@/components/notes/NoteList";

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadNotes() {
    try {
      setLoading(true);
      setError(null);
      const data = await getNotes();
      setNotes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load notes");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadNotes();
  }, []);

  async function handleCreate(payload: CreateNotePayload) {
    try {
      setSubmitting(true);
      setError(null);
      const created = await createNote(payload);
      setNotes((prev) => [created, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create note");
    } finally {
      setSubmitting(false);
    }
  }

  const totalNotes = useMemo(() => notes.length, [notes]);

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 pb-20">
      {/* Header Section */}
      <div className="mb-8">
        <p className="text-textMuted uppercase tracking-widest text-sm mb-2">
          Knowledge Vault / Notes
        </p>
        <h1 className="text-4xl font-bold text-textMain mb-4">
          Notes Workspace
        </h1>
        <p className="text-textSoft max-w-2xl leading-relaxed text-lg">
          Capture knowledge notes, organize them by date, and build the first
          end-to-end flow of the product: create → persist → retrieve.
        </p>
      </div>

      {/* Main Content Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        {/* Create Note Section */}
        <div className="lg:col-span-2">
          <div className="bg-surface border border-borderSoft rounded-xl p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-textMain mb-6">
              Create Note
            </h2>
            <NoteForm onSubmit={handleCreate} submitting={submitting} />
          </div>
        </div>

        {/* Notes List Section */}
        <div className="lg:col-span-3">
          <div className="bg-surface border border-borderSoft rounded-xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-semibold text-textMain mb-1">
                  Recent Notes
                </h2>
                <p className="text-textMuted">
                  {totalNotes} note{totalNotes !== 1 ? "s" : ""}
                </p>
              </div>
              <button
                onClick={() => void loadNotes()}
                className="inline-flex items-center px-4 py-2 bg-surfaceSoft hover:bg-borderSoft text-textMain border border-borderSoft rounded-lg transition-colors duration-200 font-medium"
              >
                Refresh
              </button>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-900/20 border border-red-700/50 rounded-lg text-red-300">
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-2 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {error}
                </div>
              </div>
            )}

            <NoteList notes={notes} loading={loading} />
          </div>
        </div>
      </section>
    </main>
  );
}
