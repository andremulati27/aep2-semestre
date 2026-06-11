package br.com.portaldocidadao.dto.profile;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UserProfileUpdateRequest(
        @NotBlank(message = "nome completo e obrigatorio")
        @Size(max = 120, message = "nome deve ter no maximo 120 caracteres")
        String fullName,

        @NotBlank(message = "email e obrigatorio")
        @Email(message = "email invalido")
        @Size(max = 160, message = "email deve ter no maximo 160 caracteres")
        String email,

        @NotBlank(message = "telefone e obrigatorio")
        @Size(max = 20, message = "telefone deve ter no maximo 20 caracteres")
        String phone
) {
}
