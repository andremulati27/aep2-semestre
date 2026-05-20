package br.com.portaldocidadao.dto.rating;

import java.time.LocalDateTime;

public record RatingResponse(
        Long id,
        Long requestId,
        int score,
        String comment,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
