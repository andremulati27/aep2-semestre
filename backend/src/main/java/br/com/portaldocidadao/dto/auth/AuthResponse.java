package br.com.portaldocidadao.dto.auth;

import br.com.portaldocidadao.entity.UserRole;

public record AuthResponse(
        Long userId,
        String fullName,
        String email,
        UserRole role,
        boolean temporary,
        String token
) {
}
