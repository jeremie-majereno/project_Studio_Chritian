package com.nastiastudio.backend.service;

import com.nastiastudio.backend.model.ContactInquiry;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    // You can inject JavaMailSender or use Resend API client here
    // private final JavaMailSender mailSender;

    public void sendInquiryNotification(ContactInquiry inquiry) {
        // Implement email sending logic to the admin (Nastia)
        String subject = "New Contact Inquiry from: " + inquiry.getName();
        String body = "You have a new inquiry for a " + inquiry.getSessionType() + " session.\n" +
                "Date: " + inquiry.getPreferredDate() + "\n" +
                "Message: " + inquiry.getMessage();
        
        System.out.println("Email would be sent here:");
        System.out.println("Subject: " + subject);
        System.out.println("Body: \n" + body);
    }
}
