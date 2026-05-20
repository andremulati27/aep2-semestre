package br.com.portaldocidadao.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ServiceRequestCreateRequest(
        @NotBlank(message = "titulo e obrigatorio")
        @Size(max = 140, message = "titulo deve ter no maximo 140 caracteres")
        String title,

        @NotBlank(message = "descricao e obrigatoria")
        @Size(max = 1000, message = "descricao deve ter no maximo 1000 caracteres")
        String description,

        @NotBlank(message = "categoria e obrigatoria")
        @Size(max = 80, message = "categoria deve ter no maximo 80 caracteres")
        String category,

        @NotBlank(message = "localizacao e obrigatoria")
        @Size(max = 160, message = "localizacao deve ter no maximo 160 caracteres")
        String location,

        @NotBlank(message = "tipo da ocorrencia e obrigatorio")
        @Size(max = 80, message = "tipo da ocorrencia deve ter no maximo 80 caracteres")
        String occurrenceType,

        @Size(max = 800, message = "observacoes deve ter no maximo 800 caracteres")
        String observations
) {
}
