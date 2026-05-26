package br.com.portaldocidadao.controller;

import br.com.portaldocidadao.dto.ApiResponse;
import br.com.portaldocidadao.dto.request.RequestAttachmentResponse;
import br.com.portaldocidadao.dto.request.ServiceRequestCreateRequest;
import br.com.portaldocidadao.dto.request.ServiceRequestDashboardResponse;
import br.com.portaldocidadao.dto.request.ServiceRequestStatusUpdateRequest;
import br.com.portaldocidadao.dto.request.ServiceRequestSummaryResponse;
import br.com.portaldocidadao.service.ServiceRequestService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
@RequiredArgsConstructor
public class RequestController {

    private final ServiceRequestService serviceRequestService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<ServiceRequestSummaryResponse>>> list(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(ApiResponse.success("Solicitações carregadas", serviceRequestService.listByUser(userId)));
    }

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<ServiceRequestDashboardResponse>> dashboard(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(ApiResponse.success("Resumo de solicitações carregado", serviceRequestService.getDashboard(userId)));
    }

    @GetMapping("/{requestId}")
    public ResponseEntity<ApiResponse<ServiceRequestSummaryResponse>> details(
            @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long requestId
    ) {
        return ResponseEntity.ok(ApiResponse.success("Solicitação carregada", serviceRequestService.getById(userId, requestId)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ServiceRequestSummaryResponse>> create(
            @RequestHeader("X-User-Id") Long userId,
            @Valid @RequestBody ServiceRequestCreateRequest request
    ) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Solicitação criada com sucesso", serviceRequestService.create(userId, request)));
    }

    @PatchMapping("/{requestId}/status")
    public ResponseEntity<ApiResponse<ServiceRequestSummaryResponse>> updateStatus(
            @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long requestId,
            @Valid @RequestBody ServiceRequestStatusUpdateRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.success("Status atualizado", serviceRequestService.updateStatus(userId, requestId, request)));
    }

    @GetMapping("/{requestId}/attachments")
    public ResponseEntity<ApiResponse<List<RequestAttachmentResponse>>> listAttachments(
            @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long requestId
    ) {
        return ResponseEntity.ok(ApiResponse.success("Anexos carregados", serviceRequestService.listAttachments(userId, requestId)));
    }

    @PostMapping("/{requestId}/attachments")
    public ResponseEntity<ApiResponse<RequestAttachmentResponse>> uploadAttachment(
            @RequestHeader("X-User-Id") Long userId,
            @PathVariable Long requestId,
            @RequestParam("file") MultipartFile file
    ) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Anexo salvo com sucesso", serviceRequestService.uploadAttachment(userId, requestId, file)));
    }
}
