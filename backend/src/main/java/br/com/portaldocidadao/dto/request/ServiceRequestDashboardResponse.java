package br.com.portaldocidadao.dto.request;

import java.util.List;

public record ServiceRequestDashboardResponse(
        List<ServiceRequestMetricResponse> metrics,
        List<ServiceRequestStatusCountResponse> statusChart,
        List<ServiceRequestSummaryResponse> requests
) {
}
