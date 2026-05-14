package br.com.portaldocidadao.dto.request;

import br.com.portaldocidadao.entity.RequestStatus;

import java.time.LocalDateTime;

public record ServiceRequestSummaryResponse(
        Long id,
        String title,
        String category,
        RequestStatus status,
        int progress,
        LocalDateTime createdAt
) {
}
