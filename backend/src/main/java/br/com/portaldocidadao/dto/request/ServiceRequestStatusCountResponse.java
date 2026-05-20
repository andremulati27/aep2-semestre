package br.com.portaldocidadao.dto.request;

import br.com.portaldocidadao.entity.RequestStatus;

public record ServiceRequestStatusCountResponse(
        RequestStatus status,
        long total
) {
}
