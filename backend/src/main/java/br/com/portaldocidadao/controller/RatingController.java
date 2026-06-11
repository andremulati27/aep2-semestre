package br.com.portaldocidadao.controller;

import br.com.portaldocidadao.dto.ApiResponse;
import br.com.portaldocidadao.dto.rating.RatingRequest;
import br.com.portaldocidadao.dto.rating.RatingResponse;
import br.com.portaldocidadao.service.RatingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/ratings")
@RequiredArgsConstructor
public class RatingController {

    private final RatingService ratingService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<RatingResponse>>> list(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(ApiResponse.success("Avaliações carregadas", ratingService.listByUser(userId)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<RatingResponse>> save(
            @RequestHeader("X-User-Id") Long userId,
            @Valid @RequestBody RatingRequest request
    ) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Avaliação salva com sucesso", ratingService.save(userId, request)));
    }
}
