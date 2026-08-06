package com.nastiastudio.backend.service;

import com.nastiastudio.backend.model.Lead;
import com.nastiastudio.backend.repository.LeadRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class LeadService {

    @Autowired
    private LeadRepository leadRepository;

    public List<Lead> getAllLeads() {
        return leadRepository.findAll();
    }

    public Lead createLead(Lead lead) {
        return leadRepository.save(lead);
    }

    public Lead updateLeadStatus(UUID id, String status) {
        Lead lead = leadRepository.findById(id).orElseThrow(() -> new RuntimeException("Lead not found"));
        lead.setStatus(status);
        return leadRepository.save(lead);
    }
    
    public Lead updateLead(UUID id, Lead updatedLead) {
        Lead lead = leadRepository.findById(id).orElseThrow(() -> new RuntimeException("Lead not found"));
        lead.setName(updatedLead.getName());
        lead.setEmail(updatedLead.getEmail());
        lead.setSessionType(updatedLead.getSessionType());
        lead.setDate(updatedLead.getDate());
        lead.setAmount(updatedLead.getAmount());
        lead.setPriority(updatedLead.getPriority());
        lead.setStatus(updatedLead.getStatus());
        lead.setNotes(updatedLead.getNotes());
        return leadRepository.save(lead);
    }

    public void deleteLead(UUID id) {
        leadRepository.deleteById(id);
    }
}
