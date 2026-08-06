package com.nastiastudio.backend.service;

import com.nastiastudio.backend.model.ClientGallery;
import com.nastiastudio.backend.model.GalleryPhoto;
import com.nastiastudio.backend.repository.ClientGalleryRepository;
import com.nastiastudio.backend.repository.GalleryPhotoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class GalleryService {

    @Autowired
    private ClientGalleryRepository galleryRepository;

    @Autowired
    private GalleryPhotoRepository photoRepository;

    public Optional<ClientGallery> getGalleryByToken(String token) {
        return galleryRepository.findByToken(token);
    }

    public List<ClientGallery> getAllGalleries() {
        return galleryRepository.findAll();
    }

    public ClientGallery createGallery(ClientGallery gallery) {
        return galleryRepository.save(gallery);
    }

    public GalleryPhoto addPhotoToGallery(UUID galleryId, GalleryPhoto photo) {
        ClientGallery gallery = galleryRepository.findById(galleryId)
                .orElseThrow(() -> new RuntimeException("Gallery not found"));
        photo.setGallery(gallery);
        return photoRepository.save(photo);
    }

    public void deleteGallery(UUID id) {
        galleryRepository.deleteById(id);
    }
}
