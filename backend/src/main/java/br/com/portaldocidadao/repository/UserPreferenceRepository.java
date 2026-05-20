package br.com.portaldocidadao.repository;

import br.com.portaldocidadao.entity.UserEntity;
import br.com.portaldocidadao.entity.UserPreferenceEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserPreferenceRepository extends JpaRepository<UserPreferenceEntity, Long> {

    Optional<UserPreferenceEntity> findByUser(UserEntity user);
}
