package com.nastiastudio.backend.service;

import com.nastiastudio.backend.enums.InquiryStatus;
import com.nastiastudio.backend.model.ContactInquiry;
import com.nastiastudio.backend.repository.ContactInquiryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class InquiryService {

    @Autowired
    private ContactInquiryRepository repository;

    public ContactInquiry submitInquiry(ContactInquiry inquiry) {
        // Here we would also trigger the email sending service
        return repository.save(inquiry);
    }

    public List<ContactInquiry> getAllInquiries() {
        return repository.findAll();
    }

    public ContactInquiry updateStatus(UUID id, InquiryStatus status) {
        ContactInquiry inquiry = repository.findById(id).orElseThrow(() -> new RuntimeException("Inquiry not found"));
        inquiry.setStatus(status);
        return repository.save(inquiry);
    }
}
