# Product Requirements Document (PRD)

## Document Metadata
* **Project Name:** PT Primamas Segara Unggul - Landing Page & Portal Redesign
* **Document Version:** 1.0.0
* **Date:** August 2, 2026
* **Status:** Draft / Proposed
* **Target Audience:** Executive Leadership, UI/UX Designers, Frontend & Backend Engineers, Operations Team

---

## 1. Executive Summary & Project Overview

### 1.1 Executive Summary
PT Primamas Segara Unggul (PSU) is a leading container depot and integrated logistics service provider based in Surabaya, East Java, operating multi-site facilities (Depo Kalianak 55A and Depo Kalianak 108i) and holding key international ISO certifications (ISO 9001, ISO 14001, ISO 45001, ISO 28000). 

The primary goal of this project is to execute a modern, enterprise-grade redesign of the corporate landing page (https://primamas.com/). The new platform must project a highly professional, tech-forward, and trustworthy brand image while preserving 100% of the operational functionality daily users (EMKL agents, shipping lines/principals, truck drivers, consignees, and finance teams) rely on.

### 1.2 Core Objectives
1. **Elevate Brand Positioning:** Modernize visual identity to reflect PSU’s market leadership, ISO standards, and strategic partnership with global lines (e.g., Maersk, Hapag-Lloyd, Sinokor, HMM).
2. **Optimize Operational Workflows:** Streamline the multi-module tracking and document lookup system (E-Faktur, TPP, TPS PLP, PJT, LCL Manifest, Depo D/O, and Empty Container) via a clean, unified Tracking & Portal Hub.
3. **Enhance Mobile & Field Usability:** Ensure seamless mobile responsiveness for drivers, field agents, and logistics personnel checking status on mobile devices in depot/port environments.
4. **Improve Information Architecture:** Restructure corporate news, announcements, facility specs, equipment listings, and department-specific contact channels for faster discovery.
5. **Zero Breaking Changes:** Preserve all existing backend API query logic, database schema inputs, and tracking endpoint parameters.

---

## 2. Stakeholders & User Persona Analysis

| Persona | Key Goals | Pain Points with Current Portal | Redesign Needs |
| :--- | :--- | :--- | :--- |
| **EMKL / Expeditor Agent** | Fast checking of LCL, TPS/TPP clearance status, and SPPB details. | Dense forms, unorganized table views on mobile, hard to find specific search types. | Quick-tab switcher, clear status badges, mobile-optimized table scrolling. |
| **Finance / Billing Staff** | Downloading E-Faktur invoices for `2X-XXXXXX` and `PSU-2X-XXXXXX` formats. | Dual forms taking up screen real estate, confusion over required key fields. | Unified E-Faktur download card with clear format selector and instant validation. |
| **Truck Driver / Field Transporter** | Checking Depo D/O validity, seal numbers, and gate in/out status. | Desktop-heavy layout hard to navigate on low-cost smartphones at depot gates. | Touch-friendly inputs, large search buttons, clear visual status indicators. |
| **Shipping Line / Principal** | Reviewing empty container stock, grade, manufacture date, and movement reports. | Information scattered across static blocks and outdated table views. | Dedicated Empty Container lookup tab with clean structured key-value display. |
| **Executive / Corporate Partner** | Assessing company credentials, ISO compliance, facilities, and partnership potential. | Corporate profile buried below raw functional tracking tables. | High-impact hero section, live stats bar, interactive facilities section, ISO trust badges. |

---

## 3. Functional Requirements

### 3.1 Multi-Module Container & Document Tracking Hub (Core Utility)
The redesign MUST maintain full functional parity for all seven (7) core tracking and lookup modules currently active on primamas.com:

1. **E-Faktur Download Module:**
   * Support Invoice formats: Standard (`2X-XXXXXX`) and PSU (`PSU-2X-XXXXXX`).
   * Key verification options: NPWP 16 Digit, NPWP 15 Digit, and Key Faktur Pajak.
   * Action: Trigger direct download/generation of official tax invoice PDF.

2. **TPP Container Search ( tempat Penimbunan Sementara / Pabean):**
   * Sub-types: TPP Full, TPP LCL.
   * Query inputs: Container Number / BL / Invoice reference.
   * Data fields displayed: Status, Date In/Out, Consignee, Size, Type, Location, Vessel-Voyage, Principle, SPPB No/Date, Police License Plate, Behandle No/Date.

3. **TPS Container Search (Tempat Penimbunan Sementara PLP):**
   * Sub-types: TPS PLP.
   * Data fields displayed: PLP No/Date, Size, Location, Vessel-Voyage, Principle, Arrival Date, Gate In/Out, SPPB details.

4. **PJT Container Search (Perusahaan Jasa Titipan):**
   * Data fields displayed: PLP No/Date, Container No, Master BL No, Truck Gate-In Date, Invoice No, License Plate Out, Truck Gate-Out Date.

5. **LCL Manifest Search:**
   * Data fields displayed: PLP No/Date, Container No, Master BL No, Gate-In Date, Invoice No, Gate-Out Date, Truck License Plate, SPPB No.

6. **Depo D/O Search:**
   * Query input: Container Number.
   * Data fields displayed: Container Number, Size, Type, Date Out, Seal Number.

7. **Empty Container Stock & Movement Search:**
   * Query input: Container Number / Principle Code.
   * Data fields displayed: Principle Code, Container No, Size/Type, Grade, Manufacture Date, Max Gross Weight, Ventilation, Material, Floor Type, Gate IN (BL, Consignee, Vessel/Voy, Date IN, Vehicle No, Carrier, Condition), Gate OUT (D/O, Shipper, Principle, Vessel/Voy, Date OUT, Destination, Seal No, Vehicle No).

### 3.2 Dynamic Search Results Behavior
* **Lazy Table Rendering:** Result tables must NOT render empty placeholders on page load. Tables appear dynamically upon active search submission with smooth transition animations.
* **Filter & Global Search within Results:** Client-side filtering/sorting for multi-row results (e.g., Datatables integration with export to Excel/PDF options).
* **Export Options:** Quick copy/download of query results for field agent records.

### 3.3 Corporate Content & News System
* **ISO Certification Banner:** Highlighting ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, and ISO 28000:2022 credentials prominently.
* **Announcements & Operational Alerts:** Categorized updates (e.g., E-Document WhatsApp integration with Maersk, Holiday schedules, Wamendag visits).
* **Facility Specifications & Equipment Metrics:** Interactive display of land area (Depo 55: 60,000m², Depo 108: 21,000m²), side loaders (5 units, 8-high stacking), reach stackers (2 units, 45T capacity), forklifts, power supply (263 KVA & 66 KVA), and gensets.
* **Partner / Principal Showcase:** Animated logo carousel featuring Maersk, Hapag-Lloyd, Sinokor, Hyundai Merchant Marine (HMM), etc.

### 3.4 Operational Contact & Helpdesk Routing
Direct action routing for localized department assistance:
* **Office Phone (Hunting):** +62 31 7495119 - 21
* **TPP Helpdesk:** +62 31 7484416 | helpdesktpp@primamas.com
* **General CS / Depo:** cs@primamas.com
* **Hoarding Warehouse, LCL & PJT:** noefah@primamas.com, jayanti@primamas.com
* **Depo 108 Direct Line:** +62 31 33600990 / 991

---

## 4. Non-Functional Requirements

### 4.1 Performance & Speed
* **Page Load Time:** First Contentful Paint (FCP) < 1.2 seconds; Largest Contentful Paint (LCP) < 2.2 seconds on standard 4G connections.
* **Lightweight DOM:** Eliminate unnecessary static HTML tables from initial payload.

### 4.2 Usability & Accessibility (UI/UX)
* **Mobile Responsiveness:** 100% fluid grid layout supporting viewport widths from 320px (mobile) to 2560px (ultra-wide desktop).
* **Touch Target Sizes:** Minimum 44x44px for all interactive buttons and mobile inputs.
* **Contrast Ratio:** WCAG 2.1 AA compliance across all typography and color pairings.

### 4.3 Compatibility & Security
* **Browser Support:** Chrome, Safari, Edge, Firefox, and Opera (latest 2 major versions).
* **Cross-Device Parity:** Full functionality across Android, iOS, Windows, and macOS.
* **Security:** HTTPS enforcement, input sanitization to prevent SQLi/XSS on search fields, rate limiting on tracking endpoints.

---

## 5. System Architecture & API Constraints

```
[ Frontend: TailwindCSS / Modern JS Framework ]
                      │
                      ▼
[ Unified Search Hub Component ] (Dispatches AJAX/Fetch)
                      │
                      ▼
[ PSU Legacy Backend API / Laravel Controller Routing ]
                      │
   ┌──────────────────┼──────────────────┐
   ▼                  ▼                  ▼
[E-Faktur DB]   [Container DB]   [Manifest/PLP DB]
```

* **Constraint:** Backend API response structures MUST remain unchanged. Frontend requests must wrap parameters in identical POST/GET formats expected by the existing backend.

---

## 6. Project Phasing & Roadmap

```
Phase 1: UX/UI Design & Prototyping (Weeks 1-2)
  ├── Wireframing & Component Kit Creation
  └── User Testing with Internal Operations & EMKL Agents

Phase 2: Frontend Engineering & API Integration (Weeks 3-4)
  ├── Responsive Template Build (Tailwind / Modern HTML5)
  ├── Unified Tracking Hub Component Implementation
  └── Backend Endpoint Wiring & AJAX Testing

Phase 3: UAT, Field Testing & Deployment (Weeks 5-6)
  ├── Cross-device & Mobile Testing (Depo Gate Simulation)
  ├── Security & Performance Audits
  └── Staging to Production Cutover
```

---

## 7. Metrics & Success Criteria
* **Search Efficiency:** 30% reduction in time-to-result for container tracking lookups.
* **Mobile Engagement:** 45% increase in mobile session duration and reduced bounce rate on field queries.
* **Support Ticket Reduction:** 20% drop in phone inquiries regarding basic container status due to clearer search outputs.
