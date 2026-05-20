package br.com.portaldocidadao.dto.request;

public record ServiceRequestMetricResponse(
        String id,
        String label,
        String trend,
        long value
) {
}
