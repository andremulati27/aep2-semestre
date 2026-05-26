package br.com.portaldocidadao.dto.profile;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UserProfileUpdateRequest(
        @NotBlank(message = "nome completo é obrigatório")
        @Size(max = 120, message = "nome deve ter no maximo 120 caracteres")
        String fullName,

        @NotBlank(message = "telefone é obrigatório")
        @Size(max = 20, message = "telefone deve ter no maximo 20 caracteres")
        String phone,

        boolean notificationsEnabled
) {
}
