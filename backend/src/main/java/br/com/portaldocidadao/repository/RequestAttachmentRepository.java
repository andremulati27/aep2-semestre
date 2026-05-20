package br.com.portaldocidadao.repository;

import br.com.portaldocidadao.entity.RequestAttachmentEntity;
import br.com.portaldocidadao.entity.ServiceRequestEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RequestAttachmentRepository extends JpaRepository<RequestAttachmentEntity, Long> {

    List<RequestAttachmentEntity> findByRequestOrderByCreatedAtDesc(ServiceRequestEntity request);

    int countByRequest(ServiceRequestEntity request);
}
