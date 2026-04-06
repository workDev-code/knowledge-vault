"use client";

import { useEffect, useState } from "react";
import type { Note, CreateNotePayload } from "@/lib/api/notes";

type NoteDetailDrawerProps = {
  note: Note | null;
  open: boolean;
  loading?: boolean;
  saving?: boolean;
  onClose: () => void;
  onSave: (payload: CreateNotePayload) => Promise<void>;
};

const fieldClassName =
  "w-full rounded-xl border border-borderSoft bg-surface px-4 py-3 text-textMain placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary";

export function NoteDetailDrawer({
  note,
  open,
  loading = false,
  saving = false,
  onClose,
  onSave,
}: NoteDetailDrawerProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [noteDate, setNoteDate] = useState("");
  const [understandingLevel, setUnderstandingLevel] = useState("basic");

  useEffect(() => {
    if (!note) return;
    setTitle(note.title ?? "");
    setContent(note.content ?? "");
    setNoteDate(note.noteDate ?? "");
    setUnderstandingLevel(note.understandingLevel ?? "basic");
  }, [note]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!note) return;

    await onSave({
      title: title.trim(),
      content: content.trim(),
      noteDate,
      understandingLevel,
    });
  }

  return (
    <>
      <div
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-xl transform border-l border-borderSoft bg-[#0b1020] shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-borderSoft px-6 py-5">
            <div>
              <h2 className="text-2xl font-semibold text-textMain">Note Detail</h2>
              <p className="text-sm text-textMuted">View and update the selected note</p>
            </div>
            <button
              onClick={onClose}
              className="rounded-lg border border-borderSoft bg-surfaceSoft px-4 py-2 text-textMain transition hover:bg-borderSoft"
            >
              Close
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-6">
            {loading ? (
              <p className="text-textMuted">Loading note detail...</p>
            ) : note ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-textSoft">Title</label>
                  <input value={title} onChange={(event) => setTitle(event.target.value)} className={fieldClassName} />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-textSoft">Note Date</label>
                    <input
                      type="date"
                      value={noteDate}
                      onChange={(event) => setNoteDate(event.target.value)}
                      className={fieldClassName}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-textSoft">Understanding Level</label>
                    <select
                      value={understandingLevel}
                      onChange={(event) => setUnderstandingLevel(event.target.value)}
                      className={fieldClassName}
                    >
                      <option value="basic">Basic</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-textSoft">Content</label>
                  <textarea
                    rows={12}
                    value={content}
                    onChange={(event) => setContent(event.target.value)}
                    className={`${fieldClassName} min-h-[260px] resize-y`}
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className={`rounded-xl px-5 py-3 font-semibold transition ${
                      saving
                        ? "cursor-not-allowed bg-surfaceSoft text-textMuted"
                        : "bg-primaryStrong text-white hover:bg-primary"
                    }`}
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            ) : (
              <div className="rounded-xl border border-dashed border-borderSoft p-6 text-textMuted">
                Select a note from the list to view full detail.
              </div>
            )}
          </div>
        </div>
      </div>

      {open && (
        <button
          type="button"
          aria-label="Close detail overlay"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40"
        />
      )}
    </>
  );
}
