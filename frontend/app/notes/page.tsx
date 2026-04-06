"use client";

import { useEffect, useMemo, useState } from "react";
import {
  createNote,
  getNoteById,
  getNotes,
  updateNote,
  type CreateNotePayload,
  type Note,
} from "@/lib/api/notes";
import { NoteForm } from "@/components/notes/NoteForm";
import { NoteList } from "@/components/notes/NoteList";
import { NoteDetailDrawer } from "@/components/notes/NoteDetailDrawer";

type ToastState = {
  type: "success" | "error";
  message: string;
} | null;

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [noteDateFilter, setNoteDateFilter] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showDetailPanel, setShowDetailPanel] = useState(false);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [savingDetail, setSavingDetail] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState>(null);

  useEffect(() => {
    void loadNotes();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 2500);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  async function loadNotes(filterDate?: string) {
    try {
      setLoading(true);
      setError(null);
      const data = await getNotes(filterDate);
      setNotes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load notes");
      setToast({ type: "error", message: "Failed to load notes" });
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(payload: CreateNotePayload) {
    try {
      setSubmitting(true);
      setError(null);
      const created = await createNote(payload);
      setNotes((prev) => [created, ...prev]);
      setSelectedNote(created);
      setShowCreateForm(false);
      setShowDetailPanel(true);
      setToast({ type: "success", message: "Note created successfully" });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to create note";
      setError(message);
      setToast({ type: "error", message: "Failed to create note" });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSelect(note: Note) {
    try {
      setDetailLoading(true);
      setError(null);
      const detail = await getNoteById(note.id);
      setSelectedNote(detail);
      setShowDetailPanel(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load note detail";
      setError(message);
      setToast({ type: "error", message: "Failed to load note detail" });
    } finally {
      setDetailLoading(false);
    }
  }

  async function handleSaveDetail(payload: CreateNotePayload) {
    if (!selectedNote) return;

    try {
      setSavingDetail(true);
      setError(null);
      const updated = await updateNote(selectedNote.id, payload);
      setSelectedNote(updated);
      setNotes((prev) => prev.map((note) => (note.id === updated.id ? updated : note)));
      setToast({ type: "success", message: "Note saved successfully" });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to update note";
      setError(message);
      setToast({ type: "error", message: "Failed to update note" });
    } finally {
      setSavingDetail(false);
    }
  }

  async function handleApplyFilter() {
    await loadNotes(noteDateFilter || undefined);
  }

  const totalNotes = useMemo(() => notes.length, [notes]);

  return (
    <main className="mx-auto max-w-7xl px-6 py-10 pb-20">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-widest text-textMuted">
            Knowledge Vault / Notes
          </p>
          <h1 className="text-4xl font-bold text-textMain">Notes Workspace</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-textSoft">
            Review notes, filter by date, and open detail in a focused side panel.
          </p>
        </div>

        <button
          onClick={() => setShowCreateForm((prev) => !prev)}
          className="rounded-xl bg-primaryStrong px-5 py-3 font-semibold text-white transition hover:bg-primary"
        >
          {showCreateForm ? "Close Create Note" : "Create Note"}
        </button>
      </div>

      {showCreateForm && (
        <>
          <button
            type="button"
            aria-label="Close create note modal"
            onClick={() => setShowCreateForm(false)}
            className="fixed inset-0 z-40 bg-black/50"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <div className="w-full max-w-2xl rounded-2xl border border-borderSoft bg-[#0b1020] p-6 shadow-2xl">
              <div className="mb-6 flex items-center justify-between">
                <div className="space-y-1">
                  <h2 className="text-2xl font-semibold text-textMain">Create Note</h2>
                  <p className="text-sm text-textMuted">Capture a new knowledge note</p>
                </div>
                <button
                  onClick={() => setShowCreateForm(false)}
                  className="rounded-lg border border-borderSoft bg-surfaceSoft px-4 py-2 text-textMain transition hover:bg-borderSoft"
                >
                  Close
                </button>
              </div>
              <NoteForm onSubmit={handleCreate} submitting={submitting} />
            </div>
          </div>
        </>
      )}

      <section className="rounded-2xl border border-borderSoft bg-surface p-6 shadow-sm">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold text-textMain">Recent Notes</h2>
            <p className="text-textMuted">
              {totalNotes} note{totalNotes !== 1 ? "s" : ""}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="date"
              value={noteDateFilter}
              onChange={(event) => setNoteDateFilter(event.target.value)}
              className="w-full rounded-xl border border-borderSoft bg-surfaceSoft px-4 py-3 text-textMain outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              onClick={() => void handleApplyFilter()}
              className="rounded-xl bg-primaryStrong px-4 py-3 font-medium text-white transition hover:bg-primary"
            >
              Apply Filter
            </button>
            <button
              onClick={() => {
                setNoteDateFilter("");
                void loadNotes();
              }}
              className="rounded-xl border border-borderSoft bg-surfaceSoft px-4 py-3 font-medium text-textMain transition hover:bg-borderSoft"
            >
              Reload Notes
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-700/50 bg-red-900/20 p-4 text-red-300">
            {error}
          </div>
        )}

        <NoteList notes={notes} loading={loading} onSelect={handleSelect} />
      </section>

      <NoteDetailDrawer
        note={selectedNote}
        open={showDetailPanel}
        loading={detailLoading}
        saving={savingDetail}
        onClose={() => setShowDetailPanel(false)}
        onSave={handleSaveDetail}
      />

      {toast && (
        <div className="fixed bottom-6 right-6 z-[60]">
          <div
            className={`rounded-xl border px-4 py-3 shadow-2xl ${
              toast.type === "success"
                ? "border-emerald-700/50 bg-emerald-900/80 text-emerald-100"
                : "border-red-700/50 bg-red-900/80 text-red-100"
            }`}
          >
            {toast.message}
          </div>
        </div>
      )}
    </main>
  );
}
