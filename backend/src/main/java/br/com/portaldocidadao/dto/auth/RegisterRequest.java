package br.com.portaldocidadao.dto.auth;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record RegisterRequest(
        @NotBlank(message = "Nome completo e obrigatorio")
        @Size(max = 120, message = "Nome completo deve ter no maximo 120 caracteres")
        String fullName,

        @NotBlank(message = "Email e obrigatorio")
        @Email(message = "Email invalido")
        @Size(max = 160, message = "Email deve ter no maximo 160 caracteres")
        String email,

        @NotBlank(message = "CPF e obrigatorio")
        @Pattern(regexp = "\\d{11}", message = "CPF deve conter 11 digitos")
        String cpf,

        @NotBlank(message = "Telefone e obrigatorio")
        @Pattern(regexp = "\\d{10,11}", message = "Telefone deve conter DDD e numero")
        String phone,

        @NotNull(message = "Data de nascimento e obrigatoria")
        @Past(message = "Data de nascimento deve estar no passado")
        LocalDate birthDate,

        @NotBlank(message = "Senha e obrigatoria")
        @Size(min = 8, message = "Senha deve ter pelo menos 8 caracteres")
        String password,

        @NotBlank(message = "Confirmacao de senha e obrigatoria")
        String confirmPassword,

        boolean notificationsEnabled,

        @AssertTrue(message = "Aceite dos termos e obrigatorio")
        boolean acceptedTerms
) {
}
