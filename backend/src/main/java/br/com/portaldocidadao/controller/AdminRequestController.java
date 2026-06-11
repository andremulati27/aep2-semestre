package br.com.portaldocidadao.controller;

import br.com.portaldocidadao.dto.ApiResponse;
import br.com.portaldocidadao.dto.admin.AdminProgressUpdateRequest;
import br.com.portaldocidadao.dto.admin.AdminRequestResponse;
import br.com.portaldocidadao.dto.admin.AdminStatusUpdateRequest;
import br.com.portaldocidadao.service.ServiceRequestService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/requests")
@RequiredArgsConstructor
public class AdminRequestController {

    private final ServiceRequestService serviceRequestService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<AdminRequestResponse>>> list() {
        return ResponseEntity.ok(ApiResponse.success("Solicitacoes administrativas carregadas", serviceRequestService.listAdminRequests()));
    }

    @GetMapping("/{requestId}")
    public ResponseEntity<ApiResponse<AdminRequestResponse>> details(@PathVariable Long requestId) {
        return ResponseEntity.ok(ApiResponse.success("Solicitacao administrativa carregada", serviceRequestService.getAdminRequest(requestId)));
    }

    @PatchMapping("/{requestId}/status")
    public ResponseEntity<ApiResponse<AdminRequestResponse>> updateStatus(
            @PathVariable Long requestId,
            @Valid @RequestBody AdminStatusUpdateRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.success("Status atualizado", serviceRequestService.updateAdminStatus(requestId, request)));
    }

    @PatchMapping("/{requestId}/progress")
    public ResponseEntity<ApiResponse<AdminRequestResponse>> updateProgress(
            @PathVariable Long requestId,
            @Valid @RequestBody AdminProgressUpdateRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.success("Andamento atualizado", serviceRequestService.updateAdminProgress(requestId, request)));
    }
}
