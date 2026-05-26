package br.com.portaldocidadao.controller;

import br.com.portaldocidadao.dto.ApiResponse;
import br.com.portaldocidadao.dto.auth.AuthResponse;
import br.com.portaldocidadao.dto.auth.LoginRequest;
import br.com.portaldocidadao.dto.auth.RegisterRequest;
import br.com.portaldocidadao.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Conta criada com sucesso", authService.register(request)));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Login realizado com sucesso", authService.login(request)));
    }

    @PostMapping("/anonymous")
    public ResponseEntity<ApiResponse<AuthResponse>> anonymous() {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Sessão de visitante criada com sucesso", authService.createVisitor()));
    }

    @PostMapping("/visitor")
    public ResponseEntity<ApiResponse<AuthResponse>> visitor() {
        return anonymous();
    }

    @GetMapping("/session")
    public ResponseEntity<ApiResponse<AuthResponse>> session(@RequestHeader(value = "X-User-Id", required = false) Long userId) {
        return ResponseEntity.ok(ApiResponse.success("Sessão carregada", authService.session(userId)));
    }

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<Void>> logout() {
        return ResponseEntity.ok(ApiResponse.success("Logout realizado com sucesso", null));
    }
}
