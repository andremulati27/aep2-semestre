package br.com.portaldocidadao.dto.auth;

import br.com.portaldocidadao.entity.UserRole;

import java.time.LocalDateTime;

public record AuthResponse(
        Long userId,
        String fullName,
        String email,
        UserRole role,
        boolean temporary,
        boolean active,
        LocalDateTime lastLogin,
        String token
) {
}
