package com.nastiastudio.backend.controller;

import com.nastiastudio.backend.enums.Category;
import com.nastiastudio.backend.model.ContactInquiry;
import com.nastiastudio.backend.model.PortfolioItem;
import com.nastiastudio.backend.service.InquiryService;
import com.nastiastudio.backend.service.PortfolioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/public")
public class PublicController {

    @Autowired
    private PortfolioService portfolioService;

    @Autowired
    private InquiryService inquiryService;

    @GetMapping("/portfolio")
    public ResponseEntity<List<PortfolioItem>> getPortfolioItems(@RequestParam(required = false) Category category) {
        if (category != null) {
            return ResponseEntity.ok(portfolioService.getItemsByCategory(category));
        }
        return ResponseEntity.ok(portfolioService.getAllItems());
    }

    @GetMapping("/portfolio/featured")
    public ResponseEntity<List<PortfolioItem>> getFeaturedItems() {
        return ResponseEntity.ok(portfolioService.getFeaturedItems());
    }

    @PostMapping("/inquiries")
    public ResponseEntity<ContactInquiry> submitInquiry(@RequestBody ContactInquiry inquiry) {
        return ResponseEntity.ok(inquiryService.submitInquiry(inquiry));
    }
}
