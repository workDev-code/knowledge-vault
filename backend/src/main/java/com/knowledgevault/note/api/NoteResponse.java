package com.knowledgevault.note.api;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public record NoteResponse(
        UUID id,
        String title,
        String content,
        LocalDate noteDate,
        String understandingLevel,
        Instant createdAt,
        Instant updatedAt
) {
}
