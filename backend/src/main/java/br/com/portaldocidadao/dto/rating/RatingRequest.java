package br.com.portaldocidadao.dto.rating;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record RatingRequest(
        @NotNull(message = "solicitacao e obrigatoria")
        Long requestId,

        @Min(value = 1, message = "nota minima e 1")
        @Max(value = 5, message = "nota maxima e 5")
        int score,

        @Size(max = 600, message = "comentario deve ter no maximo 600 caracteres")
        String comment
) {
}
