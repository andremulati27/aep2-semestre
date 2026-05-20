package br.com.portaldocidadao.dto.request;

import br.com.portaldocidadao.entity.RequestPriority;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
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

        @NotNull(message = "prioridade e obrigatoria")
        RequestPriority priority
) {
}
