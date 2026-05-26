package br.com.portaldocidadao.controller;

import br.com.portaldocidadao.dto.ApiResponse;
import br.com.portaldocidadao.dto.preference.UserPreferenceResponse;
import br.com.portaldocidadao.dto.preference.UserPreferenceUpdateRequest;
import br.com.portaldocidadao.service.UserPreferenceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/preferences")
@RequiredArgsConstructor
public class UserPreferenceController {

    private final UserPreferenceService userPreferenceService;

    @GetMapping
    public ResponseEntity<ApiResponse<UserPreferenceResponse>> getPreferences(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(ApiResponse.success("Preferências carregadas", userPreferenceService.getPreferences(userId)));
    }

    @PutMapping
    public ResponseEntity<ApiResponse<UserPreferenceResponse>> updatePreferences(
            @RequestHeader("X-User-Id") Long userId,
            @RequestBody UserPreferenceUpdateRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.success("Preferências atualizadas", userPreferenceService.updatePreferences(userId, request)));
    }
}
