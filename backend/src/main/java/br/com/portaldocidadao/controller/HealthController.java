package br.com.portaldocidadao.controller;

import br.com.portaldocidadao.dto.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.OffsetDateTime;
import java.util.Map;

@RestController
@RequestMapping("/api/health")
public class HealthController {

    @GetMapping
    public ApiResponse<Map<String, Object>> health() {
        return ApiResponse.success("API disponivel", Map.of(
                "status", "UP",
                "timestamp", OffsetDateTime.now()
        ));
    }
}
