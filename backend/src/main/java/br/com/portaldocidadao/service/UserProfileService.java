package br.com.portaldocidadao.service;

import br.com.portaldocidadao.dto.profile.UserProfileResponse;
import br.com.portaldocidadao.dto.profile.UserProfileUpdateRequest;
import br.com.portaldocidadao.dto.profile.UserSettingsResponse;
import br.com.portaldocidadao.dto.profile.UserSettingsUpdateRequest;
import br.com.portaldocidadao.entity.UserEntity;
import br.com.portaldocidadao.exception.BusinessException;
import br.com.portaldocidadao.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserProfileService {

    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public UserProfileResponse getProfile(Long userId) {
        return toProfile(findUser(userId));
    }

    @Transactional
    public UserProfileResponse updateProfile(Long userId, UserProfileUpdateRequest request) {
        UserEntity user = findUser(userId);
        user.setFullName(request.fullName().trim());
        user.setPhone(onlyDigits(request.phone()));
        user.setNotificationsEnabled(request.notificationsEnabled());
        return toProfile(userRepository.save(user));
    }

    @Transactional(readOnly = true)
    public UserSettingsResponse getSettings(Long userId) {
        UserEntity user = findUser(userId);
        return new UserSettingsResponse(user.isNotificationsEnabled(), "pt-BR", "compact");
    }

    @Transactional
    public UserSettingsResponse updateSettings(Long userId, UserSettingsUpdateRequest request) {
        UserEntity user = findUser(userId);
        user.setNotificationsEnabled(request.notificationsEnabled());
        UserEntity updated = userRepository.save(user);
        return new UserSettingsResponse(updated.isNotificationsEnabled(), "pt-BR", "compact");
    }

    private UserEntity findUser(Long userId) {
        if (userId == null) {
            throw new BusinessException("Usuario autenticado e obrigatorio");
        }

        return userRepository.findById(userId)
                .orElseThrow(() -> new BusinessException("Usuario nao encontrado"));
    }

    private String onlyDigits(String value) {
        return value == null ? "" : value.replaceAll("\\D", "");
    }

    private UserProfileResponse toProfile(UserEntity user) {
        return new UserProfileResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getCpf(),
                user.getPhone(),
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
