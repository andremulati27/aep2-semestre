package br.com.portaldocidadao.service;

import br.com.portaldocidadao.dto.request.RequestAttachmentResponse;
import br.com.portaldocidadao.dto.request.ServiceRequestCreateRequest;
import br.com.portaldocidadao.dto.request.ServiceRequestDashboardResponse;
import br.com.portaldocidadao.dto.request.ServiceRequestMetricResponse;
import br.com.portaldocidadao.dto.request.ServiceRequestStatusUpdateRequest;
import br.com.portaldocidadao.dto.request.ServiceRequestSummaryResponse;
import br.com.portaldocidadao.dto.request.ServiceRequestTrendResponse;
import br.com.portaldocidadao.entity.RequestAttachmentEntity;
import br.com.portaldocidadao.entity.RequestStatus;
import br.com.portaldocidadao.entity.ServiceRequestEntity;
import br.com.portaldocidadao.entity.UserEntity;
import br.com.portaldocidadao.exception.BusinessException;
import br.com.portaldocidadao.repository.RequestAttachmentRepository;
import br.com.portaldocidadao.repository.ServiceRequestRepository;
import br.com.portaldocidadao.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ServiceRequestService {

    private static final DateTimeFormatter CHART_DATE_FORMAT = DateTimeFormatter.ofPattern("dd/MM");

    private final ServiceRequestRepository serviceRequestRepository;
    private final RequestAttachmentRepository requestAttachmentRepository;
    private final UserRepository userRepository;
    private final RequestPriorityService requestPriorityService;

    @Value("${portal.uploads.requests-path:uploads/requests}")
    private String requestUploadsPath;

    @Transactional(readOnly = true)
    public ServiceRequestDashboardResponse getDashboard(Long userId) {
        UserEntity user = findUser(userId);
        List<ServiceRequestSummaryResponse> requests = serviceRequestRepository.findByUserOrderByCreatedAtDesc(user)
                .stream()
                .map(this::toSummary)
                .toList();

        long total = requests.size();
        long pending = countByStatus(requests, RequestStatus.PENDENTE);
        long completed = countByStatus(requests, RequestStatus.CONCLUIDO);
        long review = countByStatus(requests, RequestStatus.EM_ANALISE);

        return new ServiceRequestDashboardResponse(
                List.of(
                        new ServiceRequestMetricResponse("total", "Total", total + " protocolos", total),
                        new ServiceRequestMetricResponse("pending", "Pendentes", pending + " aguardando", pending),
                        new ServiceRequestMetricResponse("completed", "Concluídas", completed + " finalizadas", completed),
                        new ServiceRequestMetricResponse("review", "Em análise", review + " em triagem", review)
                ),
                buildTrend(requests),
                requests
        );
    }

    @Transactional(readOnly = true)
    public List<ServiceRequestSummaryResponse> listByUser(Long userId) {
        UserEntity user = findUser(userId);
        return serviceRequestRepository.findByUserOrderByCreatedAtDesc(user)
                .stream()
                .map(this::toSummary)
                .toList();
    }

    @Transactional(readOnly = true)
    public ServiceRequestSummaryResponse getById(Long userId, Long requestId) {
        UserEntity user = findUser(userId);
        return toSummary(findOwnedRequest(user, requestId));
    }

    @Transactional
    public ServiceRequestSummaryResponse create(Long userId, ServiceRequestCreateRequest request) {
        UserEntity user = findUser(userId);
        ServiceRequestEntity entity = ServiceRequestEntity.builder()
                .user(user)
                .title(request.title().trim())
                .description(request.description().trim())
                .category(request.category().trim())
                .location(request.location().trim())
                .occurrenceType(request.occurrenceType().trim())
                .observations(normalizeOptional(request.observations()))
                .status(RequestStatus.PENDENTE)
                .assignedTo("Triagem municipal")
                .priority(requestPriorityService.classify(
                        request.category(),
                        request.title(),
                        request.description(),
                        request.occurrenceType()
                ))
                .progress(20)
                .createdAt(LocalDateTime.now())
                .build();

        return toSummary(serviceRequestRepository.save(entity));
    }

    @Transactional
    public RequestAttachmentResponse uploadAttachment(Long userId, Long requestId, MultipartFile file) {
        UserEntity user = findUser(userId);
        ServiceRequestEntity request = findOwnedRequest(user, requestId);
        validateImage(file);

        try {
            Path uploadDirectory = Path.of(requestUploadsPath, String.valueOf(request.getId()));
            Files.createDirectories(uploadDirectory);

            String originalFileName = sanitizeFileName(file.getOriginalFilename());
            String storedFileName = UUID.randomUUID() + "-" + originalFileName;
            Path storedPath = uploadDirectory.resolve(storedFileName);
            Files.copy(file.getInputStream(), storedPath, StandardCopyOption.REPLACE_EXISTING);

            RequestAttachmentEntity attachment = RequestAttachmentEntity.builder()
                    .request(request)
                    .user(user)
                    .fileName(originalFileName)
                    .filePath(storedPath.toString())
                    .contentType(file.getContentType())
                    .size(file.getSize())
                    .createdAt(LocalDateTime.now())
                    .build();

            return toAttachmentResponse(requestAttachmentRepository.save(attachment));
        } catch (IOException exception) {
            throw new BusinessException("Não foi possível salvar o anexo");
        }
    }

    @Transactional(readOnly = true)
    public List<RequestAttachmentResponse> listAttachments(Long userId, Long requestId) {
        UserEntity user = findUser(userId);
        ServiceRequestEntity request = findOwnedRequest(user, requestId);

        return requestAttachmentRepository.findByRequestOrderByCreatedAtDesc(request)
                .stream()
                .map(this::toAttachmentResponse)
                .toList();
    }

    @Transactional
    public ServiceRequestSummaryResponse updateStatus(Long userId, Long requestId, ServiceRequestStatusUpdateRequest request) {
        UserEntity user = findUser(userId);
        ServiceRequestEntity entity = findOwnedRequest(user, requestId);

        entity.setStatus(request.status());
        entity.setAssignedTo(resolveAssignedTo(request.assignedTo()));
        entity.setProgress(progressForStatus(request.status()));
        entity.setUpdatedAt(LocalDateTime.now());

        return toSummary(serviceRequestRepository.save(entity));
    }

    private UserEntity findUser(Long userId) {
        if (userId == null) {
            throw new BusinessException("Usuário autenticado é obrigatório");
        }

        return userRepository.findById(userId)
                .orElseThrow(() -> new BusinessException("Usuário não encontrado"));
    }

    private ServiceRequestEntity findOwnedRequest(UserEntity user, Long requestId) {
        return serviceRequestRepository.findById(requestId)
                .filter(serviceRequest -> serviceRequest.getUser().getId().equals(user.getId()))
                .orElseThrow(() -> new BusinessException("Solicitação não encontrada"));
    }

    private long countByStatus(List<ServiceRequestSummaryResponse> requests, RequestStatus status) {
        return requests.stream()
                .filter(request -> request.status() == status)
                .count();
    }

    private List<ServiceRequestTrendResponse> buildTrend(List<ServiceRequestSummaryResponse> requests) {
        LocalDateTime now = LocalDateTime.now();

        return java.util.stream.IntStream.rangeClosed(0, 6)
                .mapToObj(dayOffset -> now.minusDays(6L - dayOffset).toLocalDate())
                .map(day -> new ServiceRequestTrendResponse(
                        CHART_DATE_FORMAT.format(day),
                        countByDayAndStatus(requests, day, RequestStatus.PENDENTE),
                        countByDayAndStatus(requests, day, RequestStatus.EM_ANALISE),
                        countByDayAndStatus(requests, day, RequestStatus.CONCLUIDO)
                ))
                .toList();
    }

    private long countByDayAndStatus(List<ServiceRequestSummaryResponse> requests, java.time.LocalDate day, RequestStatus status) {
        return requests.stream()
                .filter(request -> request.status() == status)
                .filter(request -> request.createdAt() != null && request.createdAt().toLocalDate().equals(day))
                .count();
    }

    private int progressForStatus(RequestStatus status) {
        return switch (status) {
            case PENDENTE -> 20;
            case EM_ANALISE -> 65;
            case CONCLUIDO -> 100;
        };
    }

    private String resolveAssignedTo(String assignedTo) {
        return assignedTo == null || assignedTo.isBlank() ? "Atendimento municipal" : assignedTo.trim();
    }

    private String normalizeOptional(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }

    private void validateImage(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BusinessException("Imagem é obrigatória");
        }

        String contentType = file.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new BusinessException("Apenas imagens são permitidas");
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            throw new BusinessException("Imagem deve ter no máximo 5MB");
        }
    }

    private String sanitizeFileName(String fileName) {
        String safeName = fileName == null || fileName.isBlank() ? "evidencia.jpg" : fileName;
        return safeName.replaceAll("[^a-zA-Z0-9._-]", "_");
    }

    private ServiceRequestSummaryResponse toSummary(ServiceRequestEntity entity) {
        return new ServiceRequestSummaryResponse(
                entity.getId(),
                entity.getTitle(),
                entity.getDescription(),
                entity.getCategory(),
                entity.getLocation(),
                entity.getOccurrenceType(),
                entity.getObservations(),
                entity.getStatus(),
                entity.getAssignedTo(),
                entity.getPriority(),
                requestAttachmentRepository.countByRequest(entity),
                entity.getProgress(),
                entity.getCreatedAt(),
                entity.getUpdatedAt()
        );
    }

    private RequestAttachmentResponse toAttachmentResponse(RequestAttachmentEntity entity) {
        return new RequestAttachmentResponse(
                entity.getId(),
                entity.getRequest().getId(),
                entity.getFileName(),
                entity.getFilePath(),
                entity.getContentType(),
                entity.getSize(),
                entity.getCreatedAt()
        );
    }
}
