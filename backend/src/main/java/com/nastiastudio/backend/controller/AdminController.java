package com.nastiastudio.backend.controller;

import com.nastiastudio.backend.dto.CreateAdminUserRequest;
import com.nastiastudio.backend.enums.InquiryStatus;
import com.nastiastudio.backend.enums.Role;
import com.nastiastudio.backend.model.AdminUser;
import com.nastiastudio.backend.model.ClientGallery;
import com.nastiastudio.backend.model.ContactInquiry;
import com.nastiastudio.backend.model.PortfolioItem;
import com.nastiastudio.backend.repository.AdminUserRepository;
import com.nastiastudio.backend.service.GalleryService;
import com.nastiastudio.backend.service.InquiryService;
import com.nastiastudio.backend.service.PortfolioService;
import com.nastiastudio.backend.service.LeadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private PortfolioService portfolioService;

    @Autowired
    private InquiryService inquiryService;

    @Autowired
    private GalleryService galleryService;

    @Autowired
    private AdminUserRepository adminUserRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private LeadService leadService;

    // --- Portfolio Management ---

    @PostMapping("/portfolio")
    public ResponseEntity<PortfolioItem> createPortfolioItem(@RequestBody PortfolioItem item) {
        return ResponseEntity.ok(portfolioService.createItem(item));
    }

    @PutMapping("/portfolio/{id}")
    public ResponseEntity<PortfolioItem> updatePortfolioItem(@PathVariable UUID id, @RequestBody PortfolioItem item) {
        return ResponseEntity.ok(portfolioService.updateItem(id, item));
    }

    @DeleteMapping("/portfolio/{id}")
    public ResponseEntity<Void> deletePortfolioItem(@PathVariable UUID id) {
        portfolioService.deleteItem(id);
        return ResponseEntity.ok().build();
    }

    // --- Leads (CRM) ---
    
    @GetMapping("/leads")
    public ResponseEntity<List<com.nastiastudio.backend.model.Lead>> getAllLeads() {
        return ResponseEntity.ok(leadService.getAllLeads());
    }

    @PostMapping("/leads")
    public ResponseEntity<com.nastiastudio.backend.model.Lead> createLead(@RequestBody com.nastiastudio.backend.model.Lead lead) {
        return ResponseEntity.ok(leadService.createLead(lead));
    }

    @PatchMapping("/leads/{id}/status")
    public ResponseEntity<com.nastiastudio.backend.model.Lead> updateLeadStatus(@PathVariable UUID id, @RequestParam String status) {
        return ResponseEntity.ok(leadService.updateLeadStatus(id, status));
    }

    @PutMapping("/leads/{id}")
    public ResponseEntity<com.nastiastudio.backend.model.Lead> updateLead(@PathVariable UUID id, @RequestBody com.nastiastudio.backend.model.Lead lead) {
        return ResponseEntity.ok(leadService.updateLead(id, lead));
    }

    @DeleteMapping("/leads/{id}")
    public ResponseEntity<Void> deleteLead(@PathVariable UUID id) {
        leadService.deleteLead(id);
        return ResponseEntity.ok().build();
    }

    // --- Inquiries (Public site submissions) ---

    @GetMapping("/inquiries")
    public ResponseEntity<List<ContactInquiry>> getAllInquiries() {
        return ResponseEntity.ok(inquiryService.getAllInquiries());
    }

    @PatchMapping("/inquiries/{id}/status")
    public ResponseEntity<ContactInquiry> updateInquiryStatus(@PathVariable UUID id, @RequestParam InquiryStatus status) {
        return ResponseEntity.ok(inquiryService.updateStatus(id, status));
    }

    // --- Client Galleries ---

    @GetMapping("/galleries")
    public ResponseEntity<List<ClientGallery>> getAllGalleries() {
        return ResponseEntity.ok(galleryService.getAllGalleries());
    }

    @PostMapping("/galleries")
    public ResponseEntity<ClientGallery> createGallery(@RequestBody ClientGallery gallery) {
        return ResponseEntity.ok(galleryService.createGallery(gallery));
    }

    @DeleteMapping("/galleries/{id}")
    public ResponseEntity<Void> deleteGallery(@PathVariable UUID id) {
        galleryService.deleteGallery(id);
        return ResponseEntity.ok().build();
    }

    // --- Admin User Management ---

    @GetMapping("/users")
    public ResponseEntity<List<AdminUser>> getAllAdminUsers() {
        return ResponseEntity.ok(adminUserRepository.findAll());
    }

    @PostMapping("/users")
    public ResponseEntity<?> createAdminUser(@RequestBody CreateAdminUserRequest request) {
        if (adminUserRepository.findByEmail(request.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("User already exists with this email");
        }
        AdminUser user = new AdminUser();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.ADMIN);
        return ResponseEntity.ok(adminUserRepository.save(user));
    }

    @GetMapping("/users/profile")
    public ResponseEntity<?> getProfile(@AuthenticationPrincipal UserDetails userDetails) {
        return adminUserRepository.findByEmail(userDetails.getUsername())
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/users/profile")
    public ResponseEntity<?> updateProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody com.nastiastudio.backend.dto.UpdateProfileRequest request) {
        Optional<AdminUser> optUser = adminUserRepository.findByEmail(userDetails.getUsername());
        if (optUser.isEmpty()) return ResponseEntity.notFound().build();
        AdminUser user = optUser.get();
        if (request.getName() != null) user.setName(request.getName());
        if (request.getEmail() != null) user.setEmail(request.getEmail());
        if (request.getAvatarUrl() != null) user.setAvatarUrl(request.getAvatarUrl());
        return ResponseEntity.ok(adminUserRepository.save(user));
    }

    @PutMapping("/users/password")
    public ResponseEntity<?> updatePassword(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody com.nastiastudio.backend.dto.UpdatePasswordRequest request) {
        Optional<AdminUser> optUser = adminUserRepository.findByEmail(userDetails.getUsername());
        if (optUser.isEmpty()) return ResponseEntity.notFound().build();
        AdminUser user = optUser.get();
        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPasswordHash())) {
            return ResponseEntity.badRequest().body("Current password is incorrect");
        }
        user.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
        adminUserRepository.save(user);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteAdminUser(@PathVariable UUID id) {
        adminUserRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}

