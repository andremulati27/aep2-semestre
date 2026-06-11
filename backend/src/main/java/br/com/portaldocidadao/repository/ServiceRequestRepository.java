package br.com.portaldocidadao.repository;

import br.com.portaldocidadao.entity.ServiceRequestEntity;
import br.com.portaldocidadao.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ServiceRequestRepository extends JpaRepository<ServiceRequestEntity, Long> {

    List<ServiceRequestEntity> findByUserOrderByCreatedAtDesc(UserEntity user);

    List<ServiceRequestEntity> findAllByOrderByCreatedAtDesc();

    long countByUser(UserEntity user);
}
