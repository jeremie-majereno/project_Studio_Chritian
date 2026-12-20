# Nastia Studio — Backend REST API

A modular **Java / Spring Boot** RESTful backend designed to power a photography studio platform. It supports a bilingual (EN/RU) public portfolio, client inquiry capture, a lightweight internal CRM for lead management, token-gated private client galleries, and a stateless **JWT**-secured administration panel.

---

## Key Features

- **Bilingual Public Portfolio (`EN` / `RU`)**: Exposes portfolio items with category filtering and featured highlights, supporting localized titles and accessibility alt text.
- **Public Inquiry Capture**: Accepts booking and contact requests with automatic submission timestamps and initial workflow status (`NEW`).
- **Token-Based Client Galleries**: Grants clients direct, read-only access to private photo collections via unique access tokens.
- **Admin Back-Office (`/api/admin/**`)**:
  - **Portfolio Management**: Full CRUD with partial update support (only non-null fields are modified).
  - **CRM / Lead Tracking**: Manages client leads with priority levels, quoted amounts, notes, and pipeline statuses.
  - **Inquiry Workflow**: Lists incoming inquiries and transitions their processing status.
  - **Gallery Administration**: Creates and deletes private client galleries.
  - **Account & Profile Management**: Supports creating admin accounts, updating profiles, and changing passwords with current-password verification.
  - **Media Upload**: Handles multipart image uploads with UUID-based filenames to prevent collisions, alongside a ready-to-use Cloudinary integration.
- **Stateless Security**: Secures all administrative endpoints using **JWT (HMAC-SHA)** bearer tokens, **BCrypt** password hashing, and role-based access control (`ROLE_ADMIN`).

---

## Tech Stack

- **Language & Framework**: Java, Spring Boot (Spring Web, Spring Data JPA, Spring Security)
- **Authentication & Security**: JSON Web Tokens (`io.jsonwebtoken`), BCrypt, CORS configured for frontend clients
- **Persistence**: Jakarta Persistence (JPA / Hibernate) with UUID primary keys
- **Media Storage**: Local filesystem storage served via `/uploads/**` and **Cloudinary** SDK integration
- **Notifications**: `EmailService` scaffolded for SMTP (`JavaMailSender`) or transactional email APIs (e.g., Resend)

---

## Architecture Overview

The backend follows a standard layered Spring Boot architecture with clear separation of concerns:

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
