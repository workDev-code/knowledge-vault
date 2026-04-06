export type Note = {
  id: string;
  title: string;
  content: string;
  noteDate: string;
  understandingLevel: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CreateNotePayload = {
  title: string;
  content: string;
  noteDate: string;
  understandingLevel?: string;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed with status ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export async function getNotes(noteDate?: string): Promise<Note[]> {
  const url = noteDate
    ? `${API_BASE_URL}/api/v1/notes?noteDate=${encodeURIComponent(noteDate)}`
    : `${API_BASE_URL}/api/v1/notes`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  return handleResponse<Note[]>(response);
}

export async function getNoteById(id: string): Promise<Note> {
  const response = await fetch(`${API_BASE_URL}/api/v1/notes/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  return handleResponse<Note>(response);
}

export async function createNote(payload: CreateNotePayload): Promise<Note> {
  const response = await fetch(`${API_BASE_URL}/api/v1/notes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  return handleResponse<Note>(response);
}

export async function updateNote(id: string, payload: CreateNotePayload): Promise<Note> {
  const response = await fetch(`${API_BASE_URL}/api/v1/notes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  return handleResponse<Note>(response);
}
