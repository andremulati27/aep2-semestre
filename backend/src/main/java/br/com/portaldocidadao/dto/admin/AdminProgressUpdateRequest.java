package br.com.portaldocidadao.dto.admin;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AdminProgressUpdateRequest(
        @NotBlank(message = "andamento e obrigatorio")
        @Size(max = 120, message = "andamento deve ter no maximo 120 caracteres")
        String progress
) {
}
