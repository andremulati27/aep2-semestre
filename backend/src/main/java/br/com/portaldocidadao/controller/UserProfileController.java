package br.com.portaldocidadao.controller;

import br.com.portaldocidadao.dto.ApiResponse;
import br.com.portaldocidadao.dto.profile.UserProfileResponse;
import br.com.portaldocidadao.dto.profile.UserProfileUpdateRequest;
import br.com.portaldocidadao.service.UserProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
public class UserProfileController {

    private final UserProfileService userProfileService;

    @GetMapping("/api/profile")
    public ResponseEntity<ApiResponse<UserProfileResponse>> getProfile(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(ApiResponse.success("Perfil carregado", userProfileService.getProfile(userId)));
    }

    @PutMapping("/api/profile")
    public ResponseEntity<ApiResponse<UserProfileResponse>> updateProfile(
            @RequestHeader("X-User-Id") Long userId,
            @Valid @RequestBody UserProfileUpdateRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.success("Perfil atualizado", userProfileService.updateProfile(userId, request)));
    }

    @PostMapping("/api/profile/avatar")
    public ResponseEntity<ApiResponse<UserProfileResponse>> uploadAvatar(
            @RequestHeader("X-User-Id") Long userId,
            @RequestParam("file") MultipartFile file
    ) {
        return ResponseEntity.ok(ApiResponse.success("Foto de perfil atualizada", userProfileService.uploadAvatar(userId, file)));
    }
}
