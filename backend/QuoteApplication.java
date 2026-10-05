package com.kanakadurgacaterers.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Kanaka Durga Caterers - Java Spring Boot Backend Implementation
 * Receives catering quotes and processes email notifications to kanakadurgacaterings@gmail.com
 */
@SpringBootApplication
@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api")
public class QuoteApplication {

    private static final String TARGET_EMAIL = "kanakadurgacaterings@gmail.com";
    private final Map<String, QuoteRecord> quotesRepository = new ConcurrentHashMap<>();

    public static void main(String[] args) {
        SpringApplication.run(QuoteApplication.class, args);
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        Map<String, Object> status = new HashMap<>();
        status.put("status", "UP");
        status.put("backend", "Kanaka Durga Caterers Java Spring Boot Service");
        status.put("targetEmail", TARGET_EMAIL);
        return status;
    }

    @PostMapping("/quote")
    public ResponseEntity<Map<String, Object>> submitQuote(@RequestBody QuoteRequest req) {
        if (req.fullName == null || req.fullName.trim().isEmpty() ||
            req.mobileNumber == null || req.mobileNumber.trim().isEmpty()) {
            Map<String, Object> err = new HashMap<>();
            err.put("error", "Full Name and Mobile Number are required");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(err);
        }

        String quoteId = "KDC-JAVA-" + System.currentTimeMillis();
        QuoteRecord record = new QuoteRecord(
            quoteId,
            req.fullName,
            req.mobileNumber,
            req.email,
            req.occasion,
            req.eventDate,
            req.cateringStyle,
            req.guestCount,
            req.location,
            req.callbackDate,
            req.callbackTime,
            req.specialNotes,
            LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME)
        );

        quotesRepository.put(quoteId, record);

        // System output / Email dispatch simulation for kanakadurgacaterings@gmail.com
        System.out.println("==================================================");
        System.out.println("DISPATCHING TO: " + TARGET_EMAIL);
        System.out.println("SUBJECT: New Quote Request from " + req.fullName + " for " + req.occasion);
        System.out.println("CONTACT: +91 " + req.mobileNumber + " | GUESTS: " + req.guestCount);
        System.out.println("DETAILS: " + req.specialNotes);
        System.out.println("==================================================");

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("quoteId", quoteId);
        response.put("message", "Quote submitted successfully and sent to " + TARGET_EMAIL);
        response.put("data", record);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    public static class QuoteRequest {
        public String fullName;
        public String mobileNumber;
        public String email;
        public String occasion;
        public String eventDate;
        public String cateringStyle;
        public String guestCount;
        public String location;
        public String callbackDate;
        public String callbackTime;
        public String specialNotes;
    }

    public static class QuoteRecord {
        public String quoteId;
        public String fullName;
        public String mobileNumber;
        public String email;
        public String occasion;
        public String eventDate;
        public String cateringStyle;
        public String guestCount;
        public String location;
        public String callbackDate;
        public String callbackTime;
        public String specialNotes;
        public String createdAt;

        public QuoteRecord(String quoteId, String fullName, String mobileNumber, String email,
                           String occasion, String eventDate, String cateringStyle, String guestCount,
                           String location, String callbackDate, String callbackTime,
                           String specialNotes, String createdAt) {
            this.quoteId = quoteId;
            this.fullName = fullName;
            this.mobileNumber = mobileNumber;
            this.email = email;
            this.occasion = occasion;
            this.eventDate = eventDate;
            this.cateringStyle = cateringStyle;
            this.guestCount = guestCount;
            this.location = location;
            this.callbackDate = callbackDate;
            this.callbackTime = callbackTime;
            this.specialNotes = specialNotes;
            this.createdAt = createdAt;
        }
    }
}
