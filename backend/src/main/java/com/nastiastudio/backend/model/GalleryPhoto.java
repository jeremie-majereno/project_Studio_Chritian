package com.nastiastudio.backend.model;

import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "gallery_photos")
public class GalleryPhoto {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private String url;
    private String thumbUrl;
    private String alt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "gallery_id")
    private ClientGallery gallery;

    public GalleryPhoto() {}

    // Getters and Setters

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }

    public String getThumbUrl() { return thumbUrl; }
    public void setThumbUrl(String thumbUrl) { this.thumbUrl = thumbUrl; }

    public String getAlt() { return alt; }
    public void setAlt(String alt) { this.alt = alt; }

    public ClientGallery getGallery() { return gallery; }
    public void setGallery(ClientGallery gallery) { this.gallery = gallery; }
}
