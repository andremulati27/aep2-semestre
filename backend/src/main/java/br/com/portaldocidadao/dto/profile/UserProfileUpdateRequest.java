package br.com.portaldocidadao.dto.profile;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UserProfileUpdateRequest(
        @NotBlank(message = "nome completo é obrigatório")
        @Size(max = 120, message = "nome deve ter no máximo 120 caracteres")
        String fullName,

        @NotBlank(message = "email é obrigatório")
        @Email(message = "email invalido")
        @Size(max = 160, message = "email deve ter no máximo 160 caracteres")
        String email,

        @NotBlank(message = "telefone é obrigatório")
        @Size(max = 20, message = "telefone deve ter no máximo 20 caracteres")
        String phone
) {
}
