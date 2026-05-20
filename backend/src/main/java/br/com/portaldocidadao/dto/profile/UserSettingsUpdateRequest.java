package br.com.portaldocidadao.dto.profile;

public record UserSettingsUpdateRequest(
        boolean notificationsEnabled
) {
}
