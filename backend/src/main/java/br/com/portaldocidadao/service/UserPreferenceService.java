package br.com.portaldocidadao.service;

import br.com.portaldocidadao.dto.preference.UserPreferenceResponse;
import br.com.portaldocidadao.dto.preference.UserPreferenceUpdateRequest;
import br.com.portaldocidadao.entity.UserEntity;
import br.com.portaldocidadao.entity.UserPreferenceEntity;
import br.com.portaldocidadao.exception.BusinessException;
import br.com.portaldocidadao.repository.UserPreferenceRepository;
import br.com.portaldocidadao.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class UserPreferenceService {

    private final UserPreferenceRepository userPreferenceRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public UserPreferenceResponse getPreferences(Long userId) {
        return toResponse(findOrCreate(findUser(userId)));
    }

    @Transactional
    public UserPreferenceResponse updatePreferences(Long userId, UserPreferenceUpdateRequest request) {
        UserEntity user = findUser(userId);
        UserPreferenceEntity preferences = findOrCreate(user);

        preferences.setNotifications(resolve(request.notifications(), preferences.isNotifications()));
        preferences.setDarkMode(resolve(request.darkMode(), preferences.isDarkMode()));
        preferences.setKeepLogged(resolve(request.keepLogged(), preferences.isKeepLogged()));
        preferences.setSoundsEnabled(resolve(request.soundsEnabled(), preferences.isSoundsEnabled()));
        preferences.setEmailNotifications(resolve(request.emailNotifications(), preferences.isEmailNotifications()));
        preferences.setCompactMode(resolve(request.compactMode(), preferences.isCompactMode()));
        preferences.setShowRecentHistory(resolve(request.showRecentHistory(), preferences.isShowRecentHistory()));
        preferences.setAutoRefresh(resolve(request.autoRefresh(), preferences.isAutoRefresh()));
        preferences.setUpdatedAt(LocalDateTime.now());

        user.setNotificationsEnabled(preferences.isNotifications());
        userRepository.save(user);

        return toResponse(userPreferenceRepository.save(preferences));
    }

    private UserPreferenceEntity findOrCreate(UserEntity user) {
        return userPreferenceRepository.findByUser(user)
                .orElseGet(() -> userPreferenceRepository.save(UserPreferenceEntity.builder()
                        .user(user)
                        .notifications(user.isNotificationsEnabled())
                        .darkMode(false)
                        .keepLogged(true)
                        .soundsEnabled(false)
                        .emailNotifications(user.isNotificationsEnabled())
                        .compactMode(false)
                        .showRecentHistory(true)
                        .autoRefresh(false)
                        .createdAt(LocalDateTime.now())
                        .build()));
    }

    private UserEntity findUser(Long userId) {
        if (userId == null) {
            throw new BusinessException("Usuário autenticado é obrigatório");
        }

        return userRepository.findById(userId)
                .orElseThrow(() -> new BusinessException("Usuário não encontrado"));
    }

    private boolean resolve(Boolean nextValue, boolean currentValue) {
        return nextValue == null ? currentValue : nextValue;
    }

    private UserPreferenceResponse toResponse(UserPreferenceEntity preferences) {
        return new UserPreferenceResponse(
                preferences.isNotifications(),
                preferences.isDarkMode(),
                preferences.isKeepLogged(),
                preferences.isSoundsEnabled(),
                preferences.isEmailNotifications(),
                preferences.isCompactMode(),
                preferences.isShowRecentHistory(),
                preferences.isAutoRefresh()
        );
    }
}
