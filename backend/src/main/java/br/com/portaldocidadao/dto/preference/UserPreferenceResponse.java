package br.com.portaldocidadao.dto.preference;

public record UserPreferenceResponse(
        boolean notifications,
        boolean darkMode,
        boolean keepLogged,
        boolean soundsEnabled,
        boolean emailNotifications,
        boolean compactMode,
        boolean showRecentHistory,
        boolean autoRefresh
) {
}
