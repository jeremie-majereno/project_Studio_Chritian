# NASTIA Studio — Photography Portfolio Website

## 1. Project Description

A premium bilingual (EN/RU) photography portfolio website for **NASTIA Studio** by Anastasia Petushenko, based in Minsk, Belarus. The website targets Belarusian professionals, families, and middle-to-upper class clients. The tone is elegant, warm, and understated — never cold or corporate.

**Brand:** NASTIA by Anastasia Petushenko  
**Location:** Minsk, Belarus (travel across Belarus)  
**Currency:** BYN (Belarusian Ruble)  
**Default Language:** English  

## 2. Page Structure

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, Selected Works, Testimonials, Experience Steps, Stats, Mini About |
| `/portfolio` | Portfolio | Filterable masonry gallery with lightbox |
| `/services` | Services & Pricing | 3 pricing packs, FAQ accordion |
| `/about` | About | Photographer bio, equipment, stats |
| `/contact` | Contact | 50/50 layout with info + booking form |
| `/gallery/:token` | Client Space | Protected photo gallery for clients |
| `/admin` | Admin Dashboard | Portfolio manager, Lead CRM, Gallery manager, Analytics |

## 3. Core Features

- [ ] Bilingual EN/RU with react-i18next, language toggle in navbar
- [ ] Custom cursor (desktop only) with spring lag and hover states
- [ ] Page curtain reveal animation on every page load
- [ ] Scroll-triggered reveal animations (fade up)
- [ ] Hero parallax effect
- [ ] Portfolio masonry grid with category filtering
- [ ] Custom lightbox with navigation and touch swipe
- [ ] Animated counters for stats
- [ ] Testimonial carousel (Embla)
- [ ] FAQ accordion with Framer Motion
- [ ] Contact form with validation (React Hook Form + Zod)
- [ ] Client gallery with token-based access and photo selection
- [ ] Admin dashboard with drag-and-drop (dnd-kit)
- [ ] Responsive design (mobile-first with desktop breakpoints)

## 4. Data Model Design

### Portfolio Items (stored in JSON / Supabase)
```
id: string
category: 'portrait' | 'corporate' | 'family' | 'event' | 'maternity'
title: { en: string, ru: string }
location: string
year: number
thumbnail: string (WebP 800px)
fullsize: string (WebP 2000px)
altText: { en: string, ru: string }
tags: string[]
featured: boolean
aspectRatio: '1:1' | '3:4' | '4:3' | '9:16'
```

### Client Gallery Tokens (Supabase)
```
client_id: uuid
gallery_id: uuid
token: string (UUID v4)
expiry: timestamp (30 days)
photo_quota: number
status: 'active' | 'validated'
selections: Selection[]
```

## 5. Backend / Third-party Integration Plan

| Platform | Status | Purpose |
|----------|--------|---------|
| Supabase | Not connected | Auth, database, client gallery tokens |
| Shopify | Not connected | Not needed (service-based business) |
| Stripe | Not connected | Not needed (invoicing-based) |
| Cloudinary | Planned | Image storage, WebP transforms, watermarks |
| Resend | Planned | Transactional emails |

## 6. Development Phase Plan

### Phase 1: Foundation
- **Goal:** Set up i18n, global CSS, Tailwind theme, Google Fonts
- **Deliverable:** Working i18n system, complete EN/RU translations, CSS variables, Tailwind config

### Phase 2: Global Components
- **Goal:** Build Navbar, Footer, CustomCursor, PageTransition
- **Deliverable:** Reusable layout components with all animations

### Phase 3: Home Page
- **Goal:** Complete home page with all 6 sections
- **Deliverable:** Fully animated and responsive home page

### Phase 4: Portfolio Page
- **Goal:** Masonry grid, filtering, lightbox
- **Deliverable:** Interactive portfolio with 12 placeholder items

### Phase 5: Services Page
- **Goal:** Pricing cards, FAQ accordion
- **Deliverable:** Services page with 3 pricing tiers and 8 FAQ items

### Phase 6: About & Contact Pages
- **Goal:** About page bio and contact form
- **Deliverable:** Two-column about page, validated contact form

### Phase 7: Client Space & Admin
- **Goal:** Client gallery and admin dashboard
- **Deliverable:** Token-based gallery access, admin CRUD interfaces

## Current Status

**Completed:**
- Step 1: i18n config & global CSS
- Step 2: Global components (Navbar, Footer, CustomCursor, PageTransition)
- Step 3: Home page (Hero, Selected Works, Testimonials, Experience, Stats, Mini About)
- Step 4: Portfolio page with filterable masonry + lightbox
- Step 5: Services page (pricing + FAQ)
- Step 6: About page
- Step 7: Contact page with form
- Step 8: Client Gallery with login gate, favorites, quota, lightbox, watermark
- Step 9: Admin dashboard (Portfolio Manager, Lead CRM, Gallery Manager, Analytics)
- Step 9b: Admin dashboard enhancements (Inquiry Manager, User Management, enhanced Portfolio Manager, Analytics removal)
- Step 9c: Client Gallery enhancements (username gate, batch download, comments)

**Pending:**
- None (all tasks complete)

## Notes
- Supabase not connected — all data currently uses mock files
- Shopify not connected
- Stripe not connected