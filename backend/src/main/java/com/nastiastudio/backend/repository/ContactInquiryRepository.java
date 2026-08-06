package com.nastiastudio.backend.repository;

import com.nastiastudio.backend.enums.InquiryStatus;
import com.nastiastudio.backend.model.ContactInquiry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ContactInquiryRepository extends JpaRepository<ContactInquiry, UUID> {
    List<ContactInquiry> findByStatus(InquiryStatus status);
}
