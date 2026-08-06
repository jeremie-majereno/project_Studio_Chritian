package com.nastiastudio.backend.repository;

import com.nastiastudio.backend.model.PortfolioItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface PortfolioItemRepository extends JpaRepository<PortfolioItem, UUID> {
    List<PortfolioItem> findByFeaturedTrue();
    List<PortfolioItem> findByCategory(com.nastiastudio.backend.enums.Category category);
}
