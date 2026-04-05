import type { Note } from "@/lib/api/notes";

type NoteListProps = {
  notes: Note[];
  loading?: boolean;
};

export function NoteList({ notes, loading = false }: NoteListProps) {
  if (loading) {
    return (
      <div className="text-center py-8">
        <p className="text-textMuted">Loading notes...</p>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-textMuted">No notes yet. Create the first one.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {notes.map((note) => (
        <article
          key={note.id}
          className="border border-borderSoft rounded-xl bg-surface p-6 shadow-sm hover:shadow-glow transition-shadow duration-200"
        >
          <div className="flex justify-between gap-4 items-start">
            <div className="flex-1 min-w-0">
              <h3 className="text-xl font-semibold text-textMain mb-2 leading-tight">
                {note.title}
              </h3>
              <p className="text-textSoft leading-relaxed whitespace-pre-wrap break-words">
                {note.content}
              </p>
            </div>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-surfaceSoft text-primary border border-borderSoft uppercase tracking-wide shrink-0">
              {note.understandingLevel ?? "unknown"}
            </span>
          </div>

          <div className="mt-4 pt-4 border-t border-borderSoft">
            <div className="flex flex-wrap gap-4 text-sm text-textMuted">
              <span className="flex items-center">
                <span className="font-medium">Note date:</span>
                <span className="ml-1">{note.noteDate}</span>
              </span>
              <span className="text-borderSoft">•</span>
              <span className="flex items-center">
                <span className="font-medium">Created:</span>
                <span className="ml-1">
                  {new Date(note.createdAt).toLocaleString()}
                </span>
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
