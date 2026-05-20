package br.com.portaldocidadao.dto.request;

public record ServiceRequestTrendResponse(
        String date,
        long pending,
        long inProgress,
        long completed
) {
}
