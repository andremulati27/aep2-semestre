package br.com.portaldocidadao.dto.preference;

public record UserPreferenceUpdateRequest(
        Boolean notifications,
        Boolean darkMode,
        Boolean keepLogged,
        Boolean soundsEnabled,
        Boolean emailNotifications,
        Boolean compactMode,
        Boolean showRecentHistory,
        Boolean autoRefresh
) {
}
