package com.knowledgevault.note.service;

import com.knowledgevault.note.api.CreateNoteRequest;
import com.knowledgevault.note.api.NoteResponse;
import com.knowledgevault.note.api.UpdateNoteRequest;
import com.knowledgevault.note.domain.Note;
import com.knowledgevault.note.repository.NoteRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class NoteService {

    private final NoteRepository noteRepository;

    public NoteService(NoteRepository noteRepository) {
        this.noteRepository = noteRepository;
    }

    public NoteResponse create(CreateNoteRequest request) {
        Note note = new Note();
        note.setTitle(request.getTitle().trim());
        note.setContent(request.getContent().trim());
        note.setNoteDate(request.getNoteDate());
        note.setUnderstandingLevel(request.getUnderstandingLevel());

        Note saved = noteRepository.save(note);
        return toResponse(saved);
    }

    public List<NoteResponse> findAll() {
        return noteRepository.findAllByOrderByNoteDateDescCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public NoteResponse findById(UUID id) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Note not found: " + id));
        return toResponse(note);
    }

    public List<NoteResponse> findByDate(LocalDate noteDate) {
        return noteRepository.findByNoteDateOrderByCreatedAtDesc(noteDate)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public NoteResponse update(UUID id, UpdateNoteRequest request) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Note not found: " + id));

        note.setTitle(request.getTitle().trim());
        note.setContent(request.getContent().trim());
        note.setNoteDate(request.getNoteDate());
        note.setUnderstandingLevel(request.getUnderstandingLevel());

        Note updated = noteRepository.save(note);
        return toResponse(updated);
    }

    private NoteResponse toResponse(Note note) {
        return new NoteResponse(
                note.getId(),
                note.getTitle(),
                note.getContent(),
                note.getNoteDate(),
                note.getUnderstandingLevel(),
                note.getCreatedAt(),
                note.getUpdatedAt()
        );
    }
}
