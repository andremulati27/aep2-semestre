package br.com.portaldocidadao.repository;

import br.com.portaldocidadao.entity.ServiceRequestEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ServiceRequestRepository extends JpaRepository<ServiceRequestEntity, Long> {
}
