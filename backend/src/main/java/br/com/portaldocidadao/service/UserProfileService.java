package br.com.portaldocidadao.service;

import br.com.portaldocidadao.dto.profile.UserProfileResponse;
import br.com.portaldocidadao.dto.profile.UserProfileUpdateRequest;
import br.com.portaldocidadao.entity.UserEntity;
import br.com.portaldocidadao.exception.BusinessException;
import br.com.portaldocidadao.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserProfileService {

    private final UserRepository userRepository;

    @Value("${portal.uploads.avatars-path:uploads/avatars}")
    private String avatarUploadsPath;

    @Transactional(readOnly = true)
    public UserProfileResponse getProfile(Long userId) {
        return toProfile(findUser(userId));
    }

    @Transactional
    public UserProfileResponse updateProfile(Long userId, UserProfileUpdateRequest request) {
        UserEntity user = findUser(userId);
        String nextEmail = normalizeEmail(request.email());

        if (user.isTemporary()) {
            throw new BusinessException("Visitantes nao podem alterar perfil");
        }

        if (!user.getEmail().equalsIgnoreCase(nextEmail) && userRepository.existsByEmailAndIdNot(nextEmail, user.getId())) {
            throw new BusinessException("Email ja cadastrado para outro usuario");
        }

        user.setFullName(request.fullName().trim());
        user.setEmail(nextEmail);
        user.setPhone(onlyDigits(request.phone()));
        return toProfile(userRepository.save(user));
    }

    @Transactional
    public UserProfileResponse uploadAvatar(Long userId, MultipartFile file) {
        UserEntity user = findUser(userId);

        if (user.isTemporary()) {
            throw new BusinessException("Visitantes não podem alterar foto de perfil");
        }

        validateImage(file);

        try {
            Path uploadDirectory = Path.of(avatarUploadsPath, String.valueOf(user.getId()));
            Files.createDirectories(uploadDirectory);

            String originalFileName = sanitizeFileName(file.getOriginalFilename());
            String storedFileName = UUID.randomUUID() + "-" + originalFileName;
            Path storedPath = uploadDirectory.resolve(storedFileName);
            Files.copy(file.getInputStream(), storedPath, StandardCopyOption.REPLACE_EXISTING);

            user.setAvatarPath(storedPath.toString());
            return toProfile(userRepository.save(user));
        } catch (IOException exception) {
            throw new BusinessException("Não foi possível salvar a foto de perfil");
        }
    }

    private UserEntity findUser(Long userId) {
        if (userId == null) {
            throw new BusinessException("Usuário autenticado é obrigatório");
        }

        return userRepository.findById(userId)
                .orElseThrow(() -> new BusinessException("Usuário não encontrado"));
    }

    private String onlyDigits(String value) {
        return value == null ? "" : value.replaceAll("\\D", "");
    }

    private String normalizeEmail(String value) {
        return value == null ? "" : value.trim().toLowerCase();
    }

    private void validateImage(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BusinessException("Imagem é obrigatória");
        }

        String contentType = file.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new BusinessException("Apenas imagens são permitidas");
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            throw new BusinessException("Imagem deve ter no máximo 5MB");
        }
    }

    private String sanitizeFileName(String fileName) {
        String safeName = fileName == null || fileName.isBlank() ? "avatar.jpg" : fileName;
        return safeName.replaceAll("[^a-zA-Z0-9._-]", "_");
    }

    private UserProfileResponse toProfile(UserEntity user) {
        return new UserProfileResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getCpf(),
                user.getPhone(),
                user.getAvatarPath(),
                user.getBirthDate(),
                user.getRole(),
                user.isNotificationsEnabled(),
                user.isTemporary(),
                user.isActive(),
                user.getLastLogin(),
                user.getCreatedAt()
        );
    }
}
