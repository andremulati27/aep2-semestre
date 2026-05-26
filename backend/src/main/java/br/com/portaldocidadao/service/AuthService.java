package br.com.portaldocidadao.service;

import br.com.portaldocidadao.dto.auth.AuthResponse;
import br.com.portaldocidadao.dto.auth.LoginRequest;
import br.com.portaldocidadao.dto.auth.RegisterRequest;
import br.com.portaldocidadao.entity.AuthAccessEntity;
import br.com.portaldocidadao.entity.UserEntity;
import br.com.portaldocidadao.entity.UserRole;
import br.com.portaldocidadao.exception.BusinessException;
import br.com.portaldocidadao.repository.AuthAccessRepository;
import br.com.portaldocidadao.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private static final String VISITOR_CPF_PREFIX = "000";

    private final UserRepository userRepository;
    private final AuthAccessRepository authAccessRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String email = normalizeEmail(request.email());
        String cpf = onlyDigits(request.cpf());
        String phone = onlyDigits(request.phone());

        validatePasswordConfirmation(request.password(), request.confirmPassword());
        validateCpf(cpf);
        ensureUniqueUser(email, cpf);

        UserEntity user = UserEntity.builder()
                .fullName(request.fullName().trim())
                .email(email)
                .cpf(cpf)
                .phone(phone)
                .birthDate(request.birthDate())
                .passwordHash(passwordEncoder.encode(request.password()))
                .role(UserRole.CITIZEN)
                .notificationsEnabled(request.notificationsEnabled())
                .acceptedTerms(request.acceptedTerms())
                .temporary(false)
                .active(true)
                .createdAt(LocalDateTime.now())
                .build();

        return toResponse(userRepository.save(user));
    }

    @Transactional
    public AuthResponse login(LoginRequest request) {
        UserEntity user = userRepository.findByEmail(normalizeEmail(request.email()))
                .orElseThrow(() -> new BusinessException("Email ou senha inválidos"));

        if (!user.isActive()) {
            throw new BusinessException("Usuário inativo");
        }

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new BusinessException("Email ou senha inválidos");
        }

        user.setLastLogin(LocalDateTime.now());
        UserEntity updatedUser = userRepository.save(user);
        registerAccess(updatedUser, "LOGIN");

        return toResponse(updatedUser);
    }

    @Transactional
    public AuthResponse createVisitor() {
        String visitorId = UUID.randomUUID().toString().replace("-", "");
        String visitorCpf = VISITOR_CPF_PREFIX + visitorId.substring(0, 8);
        String visitorEmail = "visitor-" + visitorId.substring(0, 12) + "@local.portal";

        UserEntity visitor = UserEntity.builder()
                .fullName("Visitante")
                .email(visitorEmail)
                .cpf(visitorCpf)
                .phone("0000000000")
                .birthDate(LocalDate.of(1900, 1, 1))
                .passwordHash(passwordEncoder.encode(UUID.randomUUID().toString()))
                .role(UserRole.VISITOR)
                .notificationsEnabled(false)
                .acceptedTerms(true)
                .temporary(true)
                .active(true)
                .lastLogin(LocalDateTime.now())
                .createdAt(LocalDateTime.now())
                .build();

        UserEntity savedVisitor = userRepository.save(visitor);
        registerAccess(savedVisitor, "ANONYMOUS");

        return toResponse(savedVisitor);
    }

    @Transactional(readOnly = true)
    public AuthResponse session(Long userId) {
        if (userId == null) {
            throw new BusinessException("Sessão inválida");
        }

        UserEntity user = userRepository.findById(userId)
                .orElseThrow(() -> new BusinessException("Sessão inválida"));

        if (!user.isActive()) {
            throw new BusinessException("Usuário inativo");
        }

        return toResponse(user);
    }

    private void ensureUniqueUser(String email, String cpf) {
        if (userRepository.existsByEmail(email)) {
            throw new BusinessException("Já existe uma conta cadastrada com este email");
        }

        if (userRepository.existsByCpf(cpf)) {
            throw new BusinessException("Já existe uma conta cadastrada com este CPF");
        }
    }

    private void validatePasswordConfirmation(String password, String confirmPassword) {
        if (!password.equals(confirmPassword)) {
            throw new BusinessException("Confirmação de senha não confere");
        }
    }

    private void validateCpf(String cpf) {
        if (cpf.length() != 11 || cpf.chars().distinct().count() == 1) {
            throw new BusinessException("CPF inválido");
        }

        int firstDigit = calculateCpfDigit(cpf, 9);
        int secondDigit = calculateCpfDigit(cpf, 10);

        if (firstDigit != Character.getNumericValue(cpf.charAt(9))
                || secondDigit != Character.getNumericValue(cpf.charAt(10))) {
            throw new BusinessException("CPF inválido");
        }
    }

    private int calculateCpfDigit(String cpf, int length) {
        int sum = 0;
        for (int index = 0; index < length; index++) {
            sum += Character.getNumericValue(cpf.charAt(index)) * (length + 1 - index);
        }
        int result = 11 - (sum % 11);
        return result >= 10 ? 0 : result;
    }

    private String onlyDigits(String value) {
        return value == null ? "" : value.replaceAll("\\D", "");
    }

    private String normalizeEmail(String email) {
        return email.trim().toLowerCase();
    }

    private void registerAccess(UserEntity user, String accessType) {
        authAccessRepository.save(AuthAccessEntity.builder()
                .user(user)
                .role(user.getRole())
                .accessType(accessType)
                .accessedAt(LocalDateTime.now())
                .build());
    }

    private AuthResponse toResponse(UserEntity user) {
        return new AuthResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole(),
                user.isTemporary(),
                user.isActive(),
                user.getLastLogin(),
                UUID.randomUUID().toString()
        );
    }
}
