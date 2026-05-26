package br.com.portaldocidadao.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ServiceRequestCreateRequest(
        @NotBlank(message = "título é obrigatório")
        @Size(max = 140, message = "titulo deve ter no maximo 140 caracteres")
        String title,

        @NotBlank(message = "descrição é obrigatória")
        @Size(max = 1000, message = "descricao deve ter no maximo 1000 caracteres")
        String description,

        @NotBlank(message = "categoria é obrigatória")
        @Size(max = 80, message = "categoria deve ter no maximo 80 caracteres")
        String category,

        @NotBlank(message = "localização é obrigatória")
        @Size(max = 160, message = "localizacao deve ter no maximo 160 caracteres")
        String location,

        @NotBlank(message = "tipo da ocorrência é obrigatório")
        @Size(max = 80, message = "tipo da ocorrencia deve ter no maximo 80 caracteres")
        String occurrenceType,

        @Size(max = 800, message = "observacoes deve ter no maximo 800 caracteres")
        String observations
) {
}
