"use client";

import { useState } from "react";
import type { CreateNotePayload } from "@/lib/api/notes";

type NoteFormProps = {
  onSubmit: (payload: CreateNotePayload) => Promise<void>;
  submitting?: boolean;
};

const today = new Date().toISOString().slice(0, 10);
const fieldClassName =
  "w-full rounded-xl border border-borderSoft bg-surface px-4 py-3 text-textMain placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary";

export function NoteForm({ onSubmit, submitting = false }: NoteFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [noteDate, setNoteDate] = useState(today);
  const [understandingLevel, setUnderstandingLevel] = useState("basic");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !content.trim()) return;

    await onSubmit({
      title: title.trim(),
      content: content.trim(),
      noteDate,
      understandingLevel,
    });

    setTitle("");
    setContent("");
    setUnderstandingLevel("basic");
    setNoteDate(today);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="space-y-2">
        <label className="block text-sm font-medium text-textSoft">Title</label>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What did you learn today?"
          className={fieldClassName}
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-textSoft">Content</label>
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Write the knowledge note here..."
          rows={7}
          className={`${fieldClassName} resize-y`}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-textSoft">Note Date</label>
          <input type="date" value={noteDate} onChange={(event) => setNoteDate(event.target.value)} className={fieldClassName} />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-textSoft">Understanding Level</label>
          <select value={understandingLevel} onChange={(event) => setUnderstandingLevel(event.target.value)} className={fieldClassName}>
            <option value="basic">Basic</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={`w-full rounded-xl px-4 py-3 font-semibold transition ${
          submitting
            ? "cursor-not-allowed bg-surfaceSoft text-textMuted"
            : "bg-primaryStrong text-white hover:bg-primary"
        }`}
      >
        {submitting ? "Saving..." : "Save Note"}
      </button>
    </form>
  );
}
