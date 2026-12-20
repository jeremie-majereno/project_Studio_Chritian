# Nastia Studio — Backend REST API

A modular **Java / Spring Boot** RESTful backend designed to power a photography studio platform. It supports a bilingual (EN/RU) public portfolio, client inquiry capture, a lightweight internal CRM for lead management, token-gated private client galleries, and a stateless **JWT**-secured administration panel.

---

## Tech Stack

- **Language & Framework**: Java, Spring Boot (Spring Web, Spring MVC, Spring Data JPA, Spring Security, Spring Validation)
- **Authentication & Security**: JSON Web Tokens (`io.jsonwebtoken`), BCrypt, role-based access control (`ROLE_ADMIN`), CORS
- **Database & Persistence**: PostgreSQL, Jakarta Persistence (JPA / Hibernate) with UUID primary keys
- **Media Storage**: Local filesystem storage served via `/uploads/**` and **Cloudinary** SDK integration
- **Notifications**: `EmailService` scaffolded for SMTP (`JavaMailSender`) or transactional email APIs (e.g., Resend)

---

## Key Features

- **Bilingual Public Portfolio (`EN` / `RU`)**: Exposes portfolio items with category filtering, featured highlights, localized titles, and accessibility alt text.
- **Client Inquiry Capture**: Accepts booking and contact requests with automatic submission timestamps and initial workflow status (`NEW`).
- **Token-Based Client Galleries**: Grants clients direct, read-only access to private photo collections via unique access tokens.
- **Admin Back-Office (`/api/admin/**`)**:
  - **Portfolio Management**: Full CRUD with partial update support (only non-null fields are modified).
  - **CRM / Lead Tracking**: Manages client leads with priority levels, quoted amounts, notes, and pipeline statuses.
  - **Inquiry Workflow**: Lists incoming inquiries and transitions their processing status.
  - **Gallery Administration**: Creates and deletes private client galleries.
  - **Account & Profile Management**: Supports creating admin accounts, updating profiles, and changing passwords with current-password verification.
  - **Media Upload**: Handles multipart image uploads with UUID-based filenames to prevent collisions, alongside a ready-to-use Cloudinary integration.
- **Stateless Security**: Secures all administrative endpoints using **JWT (HMAC-SHA)** bearer tokens and **BCrypt** password hashing.

---

## Key Responsibilities & Technical Achievements

- **Backend Architecture**: Designed and implemented a layered Spring Boot architecture separating controllers, services, repositories, entities, DTOs, security components, and configuration to ensure maintainability and separation of concerns.
- **REST API Development**: Built RESTful endpoints covering CRUD operations, HTTP method semantics, filtering, and structured JSON responses across portfolio items, inquiries, leads, galleries, and admin accounts.
- **Authentication & Authorization**: Implemented stateless authentication with Spring Security and JWT, including custom security filters, token validation, BCrypt hashing, and role-based access control.
- **Database Design & Persistence**: Modeled relational entities and managed persistence with PostgreSQL, Spring Data JPA, and Hibernate, including entity relationships and custom repository queries.
- **Media & File Handling**: Implemented multipart image uploads with UUID-based renaming and static resource mapping for serving uploaded images via `/uploads/**`.
- **Validation & Reliability**: Applied Spring Validation and structured request DTOs to validate incoming payloads and harden API error handling.

---

## Architecture Overview

The project follows a standard layered Spring Boot structure:

```text
com.nastiastudio.backend
├── config/       # WebMvc static resource mapping (/uploads/**) and startup data seeding
├── controller/   # REST controllers (Public, Client, Auth, Admin, File Upload)
├── dto/          # Request/response transfer objects (Auth, User/Profile updates)
├── enums/        # Domain enumerations (Role, Category, GalleryStatus, InquiryStatus)
├── model/        # JPA entities (AdminUser, ClientGallery, GalleryPhoto, ContactInquiry, Lead, PortfolioItem)
├── repository/   # Spring Data JPA repositories
├── security/     # SecurityFilterChain, JwtUtil, JwtAuthenticationFilter, CustomUserDetailsService
└── service/      # Business logic (Portfolio, Inquiry, Lead, Gallery, Cloudinary, Email)
