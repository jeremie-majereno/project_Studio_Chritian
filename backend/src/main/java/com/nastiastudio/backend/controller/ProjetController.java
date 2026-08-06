package com.nastiastudio.backend.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/admin")
public class ProjetController {

    @Value("${file.upload.dir:/Users/mac/programation_person/deli/image/}")
    private String uploadDir;

    @PostMapping("/upload")
    public ResponseEntity<?> uploadImage(@RequestParam("file") MultipartFile file) {
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Fichier vide"));
        }

        try {
            // 1. Créer le dossier s'il n'existe pas
            Path path = Paths.get(uploadDir);
            if (!Files.exists(path)) {
                Files.createDirectories(path);
            }

            // 2. Éviter les doublons en utilisant UUID au lieu du timestamp pour plus de sécurité
            String originalFileName = file.getOriginalFilename();
            String extension = "";
            if (originalFileName != null && originalFileName.contains(".")) {
                extension = originalFileName.substring(originalFileName.lastIndexOf("."));
            }
            
            // Generate a unique filename
            String fileName = UUID.randomUUID().toString() + extension;
            Path filePath = path.resolve(fileName);

            // 3. Copier le fichier physiquement dans le dossier
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            // 4. Retourner le chemin relatif qu'on va enregistrer en Base de Données
            // Using a JSON response which is standard for REST APIs
            return ResponseEntity.ok(Map.of("url", "/uploads/" + fileName));

        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Erreur lors de la sauvegarde de l'image"));
        }
    }
}
