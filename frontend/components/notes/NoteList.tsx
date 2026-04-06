import type { Note } from "@/lib/api/notes";

type NoteListProps = {
  notes: Note[];
  loading?: boolean;
  onSelect?: (note: Note) => void;
};

export function NoteList({ notes, loading = false, onSelect }: NoteListProps) {
  if (loading) {
    return (
      <div className="py-8 text-center">
        <p className="text-textMuted">Loading notes...</p>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="py-8 text-center">
        <p className="text-textMuted">No notes yet. Create the first one.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {notes.map((note) => (
        <button
          key={note.id}
          type="button"
          onClick={() => onSelect?.(note)}
          className="w-full rounded-xl border border-borderSoft bg-surface p-6 text-left shadow-sm transition-all duration-200 hover:border-primary/60 hover:shadow-glow"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h3 className="mb-2 text-xl font-semibold leading-tight text-textMain">
                {note.title}
              </h3>
              <p className="line-clamp-3 whitespace-pre-wrap break-words text-textSoft leading-relaxed">
                {note.content}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center rounded-full border border-borderSoft bg-surfaceSoft px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">
              {note.understandingLevel ?? "unknown"}
            </span>
          </div>

          <div className="mt-4 border-t border-borderSoft pt-4">
            <div className="flex flex-wrap gap-4 text-sm text-textMuted">
              <span>
                <span className="font-medium">Note date:</span> {note.noteDate}
              </span>
              <span className="text-borderSoft">•</span>
              <span>
                <span className="font-medium">Created:</span>{" "}
                {new Date(note.createdAt).toLocaleString()}
              </span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
