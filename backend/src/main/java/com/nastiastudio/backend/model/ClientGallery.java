package com.nastiastudio.backend.model;

import com.nastiastudio.backend.enums.GalleryStatus;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "client_galleries")
public class ClientGallery {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(unique = true, nullable = false)
    private String token;

    private String clientName;
    private LocalDate expiryDate;
    private Integer photoQuota;

    @Enumerated(EnumType.STRING)
    private GalleryStatus status;

    @OneToMany(mappedBy = "gallery", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<GalleryPhoto> photos = new ArrayList<>();

    public ClientGallery() {}

    // Getters and Setters

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public String getClientName() { return clientName; }
    public void setClientName(String clientName) { this.clientName = clientName; }

    public LocalDate getExpiryDate() { return expiryDate; }
    public void setExpiryDate(LocalDate expiryDate) { this.expiryDate = expiryDate; }

    public Integer getPhotoQuota() { return photoQuota; }
    public void setPhotoQuota(Integer photoQuota) { this.photoQuota = photoQuota; }

    public GalleryStatus getStatus() { return status; }
    public void setStatus(GalleryStatus status) { this.status = status; }

    public List<GalleryPhoto> getPhotos() { return photos; }
    public void setPhotos(List<GalleryPhoto> photos) { this.photos = photos; }
}
