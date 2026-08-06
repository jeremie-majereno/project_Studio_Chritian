package com.nastiastudio.backend.service;

import com.nastiastudio.backend.enums.Category;
import com.nastiastudio.backend.model.PortfolioItem;
import com.nastiastudio.backend.repository.PortfolioItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class PortfolioService {

    @Autowired
    private PortfolioItemRepository repository;

    public List<PortfolioItem> getAllItems() {
        return repository.findAll();
    }

    public List<PortfolioItem> getFeaturedItems() {
        return repository.findByFeaturedTrue();
    }

    public List<PortfolioItem> getItemsByCategory(Category category) {
        return repository.findByCategory(category);
    }

    public PortfolioItem createItem(PortfolioItem item) {
        return repository.save(item);
    }

    public PortfolioItem updateItem(UUID id, PortfolioItem updated) {
        PortfolioItem existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Portfolio item not found"));
        if (updated.getCategory() != null) existing.setCategory(updated.getCategory());
        if (updated.getTitleEn() != null) existing.setTitleEn(updated.getTitleEn());
        if (updated.getTitleRu() != null) existing.setTitleRu(updated.getTitleRu());
        if (updated.getLocation() != null) existing.setLocation(updated.getLocation());
        if (updated.getYear() != null) existing.setYear(updated.getYear());
        if (updated.getThumbnailUrl() != null) existing.setThumbnailUrl(updated.getThumbnailUrl());
        if (updated.getFullsizeUrl() != null) existing.setFullsizeUrl(updated.getFullsizeUrl());
        if (updated.getAltTextEn() != null) existing.setAltTextEn(updated.getAltTextEn());
        if (updated.getAltTextRu() != null) existing.setAltTextRu(updated.getAltTextRu());
        if (updated.getTags() != null) existing.setTags(updated.getTags());
        if (updated.getFeatured() != null) existing.setFeatured(updated.getFeatured());
        if (updated.getAspectRatio() != null) existing.setAspectRatio(updated.getAspectRatio());
        return repository.save(existing);
    }

    public void deleteItem(UUID id) {
        repository.deleteById(id);
    }
}
