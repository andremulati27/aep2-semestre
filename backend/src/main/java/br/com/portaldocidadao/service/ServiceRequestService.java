package br.com.portaldocidadao.service;

import br.com.portaldocidadao.dto.request.ServiceRequestCreateRequest;
import br.com.portaldocidadao.dto.request.ServiceRequestDashboardResponse;
import br.com.portaldocidadao.dto.request.ServiceRequestMetricResponse;
import br.com.portaldocidadao.dto.request.ServiceRequestStatusUpdateRequest;
import br.com.portaldocidadao.dto.request.ServiceRequestSummaryResponse;
import br.com.portaldocidadao.dto.request.ServiceRequestTrendResponse;
import br.com.portaldocidadao.entity.RequestStatus;
import br.com.portaldocidadao.entity.ServiceRequestEntity;
import br.com.portaldocidadao.entity.UserEntity;
import br.com.portaldocidadao.exception.BusinessException;
import br.com.portaldocidadao.repository.ServiceRequestRepository;
import br.com.portaldocidadao.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ServiceRequestService {

    private static final DateTimeFormatter CHART_DATE_FORMAT = DateTimeFormatter.ofPattern("dd/MM");

    private final ServiceRequestRepository serviceRequestRepository;
    private final UserRepository userRepository;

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
                        new ServiceRequestMetricResponse("completed", "Concluidas", completed + " finalizadas", completed),
                        new ServiceRequestMetricResponse("review", "Em analise", review + " em triagem", review)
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

    @Transactional
    public ServiceRequestSummaryResponse create(Long userId, ServiceRequestCreateRequest request) {
        UserEntity user = findUser(userId);
        ServiceRequestEntity entity = ServiceRequestEntity.builder()
                .user(user)
                .title(request.title().trim())
                .description(request.description().trim())
                .category(request.category().trim())
                .status(RequestStatus.PENDENTE)
                .assignedTo("Triagem municipal")
                .priority(request.priority())
                .progress(20)
                .createdAt(LocalDateTime.now())
                .build();

        return toSummary(serviceRequestRepository.save(entity));
    }

    @Transactional
    public ServiceRequestSummaryResponse updateStatus(Long userId, Long requestId, ServiceRequestStatusUpdateRequest request) {
        UserEntity user = findUser(userId);
        ServiceRequestEntity entity = serviceRequestRepository.findById(requestId)
                .filter(serviceRequest -> serviceRequest.getUser().getId().equals(user.getId()))
                .orElseThrow(() -> new BusinessException("Solicitacao nao encontrada"));

        entity.setStatus(request.status());
        entity.setAssignedTo(resolveAssignedTo(request.assignedTo()));
        entity.setProgress(progressForStatus(request.status()));
        entity.setUpdatedAt(LocalDateTime.now());

        return toSummary(serviceRequestRepository.save(entity));
    }

    private UserEntity findUser(Long userId) {
        if (userId == null) {
            throw new BusinessException("Usuario autenticado e obrigatorio");
        }

        return userRepository.findById(userId)
                .orElseThrow(() -> new BusinessException("Usuario nao encontrado"));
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

    private ServiceRequestSummaryResponse toSummary(ServiceRequestEntity entity) {
        return new ServiceRequestSummaryResponse(
                entity.getId(),
                entity.getTitle(),
                entity.getDescription(),
                entity.getCategory(),
                entity.getStatus(),
                entity.getAssignedTo(),
                entity.getPriority(),
                entity.getProgress(),
                entity.getCreatedAt(),
                entity.getUpdatedAt()
        );
    }
}
