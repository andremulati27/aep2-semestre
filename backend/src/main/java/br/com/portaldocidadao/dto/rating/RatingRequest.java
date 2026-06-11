package br.com.portaldocidadao.dto.rating;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record RatingRequest(
        @NotNull(message = "solicitação é obrigatória")
        Long requestId,

        @Min(value = 1, message = "nota mínima é 1")
        @Max(value = 5, message = "nota máxima é 5")
        int score,

        @Size(max = 600, message = "comentário deve ter no máximo 600 caracteres")
        String comment
) {
}
