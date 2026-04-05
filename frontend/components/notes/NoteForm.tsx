"use client";

import { useState } from "react";
import type { CreateNotePayload } from "@/lib/api/notes";

type NoteFormProps = {
  onSubmit: (payload: CreateNotePayload) => Promise<void>;
  submitting?: boolean;
};

const today = new Date().toISOString().slice(0, 10);

export function NoteForm({ onSubmit, submitting = false }: NoteFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [noteDate, setNoteDate] = useState(today);
  const [understandingLevel, setUnderstandingLevel] = useState("basic");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !content.trim()) {
      return;
    }

    await onSubmit({
      title: title.trim(),
      content: content.trim(),
      noteDate,
      understandingLevel,
    });

    setTitle("");
    setContent("");
    setUnderstandingLevel("basic");
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="space-y-2">
        <label className="block text-textSoft font-medium">Title</label>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What did you learn today?"
          className="w-full px-3 py-2 bg-surface border border-borderSoft rounded-lg text-textMain placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-textSoft font-medium">Content</label>
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Write the knowledge note here..."
          rows={8}
          className="w-full px-3 py-2 bg-surface border border-borderSoft rounded-lg text-textMain placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-vertical"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="block text-textSoft font-medium">Note Date</label>
          <input
            type="date"
            value={noteDate}
            onChange={(event) => setNoteDate(event.target.value)}
            className="w-full px-3 py-2 bg-surface border border-borderSoft rounded-lg text-textMain focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-textSoft font-medium">
            Understanding Level
          </label>
          <select
            value={understandingLevel}
            onChange={(event) => setUnderstandingLevel(event.target.value)}
            className="w-full px-3 py-2 bg-surface border border-borderSoft rounded-lg text-textMain focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="basic">Basic</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors duration-200 ${
          submitting
            ? "bg-surfaceSoft text-textMuted cursor-not-allowed"
            : "bg-primary hover:bg-primaryStrong text-textMain shadow-glow"
        }`}
      >
        {submitting ? "Saving..." : "Save Note"}
      </button>
    </form>
  );
}
