package com.nastiastudio.backend.repository;

import com.nastiastudio.backend.model.GalleryPhoto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface GalleryPhotoRepository extends JpaRepository<GalleryPhoto, UUID> {
}
