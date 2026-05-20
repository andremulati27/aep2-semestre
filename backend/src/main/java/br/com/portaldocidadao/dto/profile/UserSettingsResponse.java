package br.com.portaldocidadao.dto.profile;

public record UserSettingsResponse(
        boolean notificationsEnabled,
        String preferredLanguage,
        String visualDensity
) {
}
