package br.com.portaldocidadao.dto.request;

import br.com.portaldocidadao.entity.RequestStatus;
import br.com.portaldocidadao.entity.RequestPriority;

import java.time.LocalDateTime;

public record ServiceRequestSummaryResponse(
        Long id,
        String title,
        String description,
        String category,
        String location,
        String occurrenceType,
        String observations,
        RequestStatus status,
        String assignedTo,
        RequestPriority priority,
        int attachmentsCount,
        int progress,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
