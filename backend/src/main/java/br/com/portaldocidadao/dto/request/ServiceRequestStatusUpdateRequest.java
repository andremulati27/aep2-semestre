package br.com.portaldocidadao.dto.request;

import br.com.portaldocidadao.entity.RequestStatus;
import jakarta.validation.constraints.NotNull;

public record ServiceRequestStatusUpdateRequest(
        @NotNull(message = "status e obrigatorio")
        RequestStatus status,
        String assignedTo
) {
}
