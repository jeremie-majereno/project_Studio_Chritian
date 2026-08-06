package com.nastiastudio.backend.config;

import com.nastiastudio.backend.enums.Role;
import com.nastiastudio.backend.model.AdminUser;
import com.nastiastudio.backend.repository.AdminUserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;

import com.nastiastudio.backend.model.PortfolioItem;
import com.nastiastudio.backend.repository.PortfolioItemRepository;
import com.nastiastudio.backend.enums.Category;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(AdminUserRepository repository, PasswordEncoder passwordEncoder, PortfolioItemRepository portfolioRepo, org.springframework.jdbc.core.JdbcTemplate jdbcTemplate) {
        return args -> {
            try {
                jdbcTemplate.execute("ALTER TABLE admin_users DROP COLUMN username");
            } catch (Exception e) {
                // Ignore if it's already dropped or doesn't exist
            }

            // Seed default jeremie admin
            String defaultEmail = "jeremie@gmail.studio";
            if (repository.findByEmail(defaultEmail).isEmpty()) {
                AdminUser user = new AdminUser();
                user.setEmail(defaultEmail);
                user.setName("jeremie");
                user.setPasswordHash(passwordEncoder.encode("1234567890"));
                user.setRole(Role.ADMIN);
                repository.save(user);
                System.out.println("✅ Default admin user created: " + defaultEmail);
            } else {
                System.out.println("⏭️  Default admin user already exists: " + defaultEmail);
            }

            // Seed featured portfolio items if none exist
            if (portfolioRepo.count() == 0) {
                for (int i = 1; i <= 6; i++) {
                    PortfolioItem item = new PortfolioItem();
                    item.setCategory(Category.PORTRAIT);
                    item.setTitleEn("Featured Portrait " + i);
                    item.setTitleRu("Избранный Портрет " + i);
                    item.setLocation("Minsk");
                    item.setYear(2024);
                    item.setThumbnailUrl("https://readdy.ai/api/search-image?query=professional%20fine%20art%20portrait%20photography%20minimalist&width=600&height=800&seq=" + i);
                    item.setFullsizeUrl("https://readdy.ai/api/search-image?query=professional%20fine%20art%20portrait%20photography%20minimalist&width=1200&height=1600&seq=" + i);
                    item.setAltTextEn("Featured portrait photography");
                    item.setAltTextRu("Портретная фотография");
                    item.setFeatured(true);
                    item.setAspectRatio("3:4");
                    portfolioRepo.save(item);
                }
                System.out.println("✅ Seeded 6 featured portfolio items");
            }
        };
    }
}
