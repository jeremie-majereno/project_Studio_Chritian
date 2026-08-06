package com.nastiastudio.backend.repository;

import com.nastiastudio.backend.model.ClientGallery;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface ClientGalleryRepository extends JpaRepository<ClientGallery, UUID> {
    Optional<ClientGallery> findByToken(String token);
}
