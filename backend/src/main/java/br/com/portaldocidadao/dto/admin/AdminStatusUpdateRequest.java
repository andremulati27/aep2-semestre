package br.com.portaldocidadao.dto.admin;

import br.com.portaldocidadao.entity.RequestStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record AdminStatusUpdateRequest(
        @NotNull(message = "status e obrigatorio")
        RequestStatus status,

        @Size(max = 120, message = "andamento deve ter no maximo 120 caracteres")
        String progress
) {
}
