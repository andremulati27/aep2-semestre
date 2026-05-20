package br.com.portaldocidadao.repository;

import br.com.portaldocidadao.entity.RatingEntity;
import br.com.portaldocidadao.entity.ServiceRequestEntity;
import br.com.portaldocidadao.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RatingRepository extends JpaRepository<RatingEntity, Long> {

    List<RatingEntity> findByUserOrderByCreatedAtDesc(UserEntity user);

    Optional<RatingEntity> findByUserAndRequest(UserEntity user, ServiceRequestEntity request);
}
