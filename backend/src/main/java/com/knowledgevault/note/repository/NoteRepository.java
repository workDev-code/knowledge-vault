package com.knowledgevault.note.repository;

import com.knowledgevault.note.domain.Note;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public interface NoteRepository extends JpaRepository<Note, UUID> {
    List<Note> findAllByOrderByNoteDateDescCreatedAtDesc();
    List<Note> findByNoteDateOrderByCreatedAtDesc(LocalDate noteDate);
}
