package br.com.portaldocidadao.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ServiceRequestCreateRequest(
        @NotBlank(message = "título é obrigatório")
        @Size(max = 140, message = "título deve ter no máximo 140 caracteres")
        String title,

        @NotBlank(message = "descrição é obrigatória")
        @Size(max = 1000, message = "descrição deve ter no máximo 1000 caracteres")
        String description,

        @NotBlank(message = "categoria é obrigatória")
        @Size(max = 80, message = "categoria deve ter no máximo 80 caracteres")
        String category,

        @NotBlank(message = "localização é obrigatória")
        @Size(max = 160, message = "localização deve ter no máximo 160 caracteres")
        String location,

        @NotBlank(message = "tipo da ocorrência é obrigatório")
        @Size(max = 80, message = "tipo da ocorrência deve ter no máximo 80 caracteres")
        String occurrenceType,

        @Size(max = 800, message = "observações devem ter no máximo 800 caracteres")
        String observations
) {
}
