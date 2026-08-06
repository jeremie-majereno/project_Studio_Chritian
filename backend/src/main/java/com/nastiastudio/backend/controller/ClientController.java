package com.nastiastudio.backend.controller;

import com.nastiastudio.backend.model.ClientGallery;
import com.nastiastudio.backend.service.GalleryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/client/gallery")
public class ClientController {

    @Autowired
    private GalleryService galleryService;

    @GetMapping("/{token}")
    public ResponseEntity<ClientGallery> getGallery(@PathVariable String token) {
        return galleryService.getGalleryByToken(token)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
