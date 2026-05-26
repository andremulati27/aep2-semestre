package br.com.portaldocidadao.dto.profile;

import br.com.portaldocidadao.entity.UserRole;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record UserProfileResponse(
        Long id,
        String fullName,
        String email,
        String cpf,
        String phone,
        String avatarPath,
        LocalDate birthDate,
        UserRole role,
        boolean notificationsEnabled,
        boolean temporary,
        boolean active,
        LocalDateTime lastLogin,
        LocalDateTime createdAt
) {
}
