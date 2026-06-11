package br.com.portaldocidadao.service;

import br.com.portaldocidadao.dto.rating.RatingRequest;
import br.com.portaldocidadao.dto.rating.RatingResponse;
import br.com.portaldocidadao.entity.RatingEntity;
import br.com.portaldocidadao.entity.RequestStatus;
import br.com.portaldocidadao.entity.ServiceRequestEntity;
import br.com.portaldocidadao.entity.UserEntity;
import br.com.portaldocidadao.exception.BusinessException;
import br.com.portaldocidadao.repository.RatingRepository;
import br.com.portaldocidadao.repository.ServiceRequestRepository;
import br.com.portaldocidadao.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RatingService {

    public static final String COMPLETED_ONLY_MESSAGE = "A avaliacao so pode ser realizada apos a conclusao da solicitacao.";

    private final RatingRepository ratingRepository;
    private final ServiceRequestRepository serviceRequestRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<RatingResponse> listByUser(Long userId) {
        UserEntity user = findUser(userId);
        return ratingRepository.findByUserOrderByCreatedAtDesc(user)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public RatingResponse save(Long userId, RatingRequest request) {
        UserEntity user = findUser(userId);
        ServiceRequestEntity serviceRequest = serviceRequestRepository.findById(request.requestId())
                .filter(entity -> entity.getUser().getId().equals(user.getId()))
                .orElseThrow(() -> new BusinessException("Solicitacao nao encontrada para avaliacao"));

        if (serviceRequest.getStatus() != RequestStatus.CONCLUIDO) {
            throw new BusinessException(COMPLETED_ONLY_MESSAGE);
        }

        RatingEntity rating = ratingRepository.findByUserAndRequest(user, serviceRequest)
                .orElseGet(() -> RatingEntity.builder()
                        .user(user)
                        .request(serviceRequest)
                        .createdAt(LocalDateTime.now())
                        .build());

        rating.setScore(request.score());
        rating.setComment(request.comment());
        rating.setUpdatedAt(LocalDateTime.now());

        return toResponse(ratingRepository.save(rating));
    }

    private UserEntity findUser(Long userId) {
        if (userId == null) {
            throw new BusinessException("Usuario autenticado e obrigatorio");
        }

        return userRepository.findById(userId)
                .orElseThrow(() -> new BusinessException("Usuario nao encontrado"));
    }

    private RatingResponse toResponse(RatingEntity entity) {
        return new RatingResponse(
                entity.getId(),
                entity.getRequest().getId(),
                entity.getScore(),
                entity.getComment(),
                entity.getCreatedAt(),
                entity.getUpdatedAt()
        );
    }
}
