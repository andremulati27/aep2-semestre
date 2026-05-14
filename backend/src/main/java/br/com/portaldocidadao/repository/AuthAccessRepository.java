package br.com.portaldocidadao.repository;

import br.com.portaldocidadao.entity.AuthAccessEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuthAccessRepository extends JpaRepository<AuthAccessEntity, Long> {
}
