package br.com.portaldocidadao.dto.admin;

import br.com.portaldocidadao.entity.RequestPriority;
import br.com.portaldocidadao.entity.RequestStatus;

import java.time.LocalDateTime;

public record AdminRequestResponse(
        Long id,
        String requesterName,
        String requesterEmail,
        String title,
        String description,
        String category,
        String location,
        String occurrenceType,
        RequestStatus status,
        String progress,
        RequestPriority priority,
        int attachmentsCount,
        int progressPercent,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
