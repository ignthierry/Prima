# System Design & UI/UX Specification Document (DESIGN.md)

## Document Metadata
* **Project Name:** PT Primamas Segara Unggul - Landing Page & Portal Redesign
* **Document Version:** 1.0.0
* **Date:** August 2, 2026
* **Status:** Approved Architecture & Visual Design Blueprint

---

## 1. Design Philosophy & Visual Identity

### 1.1 Brand Positioning
The visual language bridges **heavy industrial logistics** with **modern digital efficiency**. PT Primamas Segara Unggul represents reliability, speed, and international standards. The design reflects structural precision, high contrast for outdoor legibility, and modern enterprise aesthetics.

### 1.2 Color Palette

```
 Primary Deep Navy    Accent Logistics Orange    Slate Industrial Grey     Clean Neutral Background
   [ #0A192F ]              [ #FF6B00 ]               [ #4A5568 ]                [ #F8FAFC ]
   Header/Corporate         Primary Buttons/Badges     Secondary Text/Borders     Page Base Fill
```

* **Primary Corporate Navy:** `#0A192F` (Deep, authoritative blue representing enterprise trust and maritime connection)
* **Accent Logistics Orange:** `#FF6B00` (High-visibility safety orange for key CTAs, search buttons, and active tabs)
* **Secondary Slate Grey:** `#4A5568` (Clean neutral for secondary data labels, borders, and subtext)
* **Background Light Canvas:** `#F8FAFC` (Off-white canvas ensuring reduced eye strain and crisp readability)
* **Status Colors:**
  * Success / In Depo: `#10B981` (Emerald Green)
  * Warning / Pending: `#F59E0B` (Amber)
  * Out / Released: `#3B82F6` (Royal Blue)

### 1.3 Typography System
* **Primary Font Family:** `Inter`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`, `sans-serif`
* **Monospace / Code (For Container & Invoice Numbers):** `JetBrains Mono`, `Fira Code`, `monospace`

| Style Level | Font Weight | Desktop Size | Mobile Size | Line Height | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Heading (H1)** | 800 (ExtraBold) | 36pt (48px) | 24pt (32px) | 1.15 | Hero Title |
| **Section Heading (H2)** | 700 (Bold) | 22pt (29px) | 16pt (21px) | 1.25 | Section Titles, Main Cards |
| **Subheading (H3)** | 600 (SemiBold) | 14pt (18px) | 12pt (16px) | 1.35 | Module Titles, Modal Headers |
| **Body Text** | 400 (Regular) | 10.5pt (14px) | 10pt (13px) | 1.50 | Standard Paragraphs, Labels |
| **Table Data / Input** | 500 (Medium) | 9.5pt (12.5px) | 9.0pt (12px) | 1.40 | Form Fields, Data Table Rows |

---

## 2. Information Architecture & Layout Structure

```
┌────────────────────────────────────────────────────────────────────────┐
│ TOPBAR: Emergency Contact | ISO Badges | Working Hours: Mon-Fri 08-24 │
├────────────────────────────────────────────────────────────────────────┤
│ NAVBAR: Logo PSU | Home | Services | Facilities | News | Contact | [Login]│
├────────────────────────────────────────────────────────────────────────┤
│ HERO SECTION: High-Res Depo Video/Image Background                     │
│  ├── Headline: Integrated Logistics & Container Depot Services         │
│  └── Subheadline: ISO Certified Operational Excellence in Surabaya     │
│                                                                        │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │ UNIFIED TRACKING & PORTAL HUB (FLOATING INTERACTIVE CARD)         │  │
│  │ [E-Faktur] [TPP] [TPS PLP] [PJT] [LCL] [Depo D/O] [Empty Cont]   │  │
│  ├──────────────────────────────────────────────────────────────────┤  │
│  │ Dynamic Form Input Panel                                         │  │
│  │ [ Select Type Dropdown ] [ Input Number Field ] [ SEARCH CTA ]   │  │
│  └──────────────────────────────────────────────────────────────────┘  │
├────────────────────────────────────────────────────────────────────────┤
│ LIVE METRICS BAR (Floating Counter Strip)                              │
│ [ 81,000 m² Depo Area ] [ 5x Side Loaders ] [ ISO 9001-28000 ] [ 24/7 ]│
├────────────────────────────────────────────────────────────────────────┤
│ CORE FACILITIES & SERVICES (4-Column Grid Cards with Hover Accent)    │
│  ├── Depo Kalianak 55A (First Depo)                                    │
│  ├── Depo Kalianak 108i (Second Depo)                                   │
│  ├── TPP & TPS PLP Customs Services                                    │
│  └── LCL Manifest & Hoarding Warehouse                                 │
├────────────────────────────────────────────────────────────────────────┤
│ LATEST ANNOUNCEMENTS & OPERATIONAL NEWS (3-Card Carousel UI)           │
├────────────────────────────────────────────────────────────────────────┤
│ SHIPPING LINE PARTNERS CAROUSEL (Maersk, Hapag-Lloyd, Sinokor, HMM)    │
├────────────────────────────────────────────────────────────────────────┤
│ FOOTER: Multi-column Contact Info | Depo Maps | Quick Links            │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. UI Component Specifications

### 3.1 Tracking & Portal Hub Component (Tabs Architecture)

#### Tab Navigation
Horizontal scrollable segment on mobile, full-width flex bar on desktop.
* **Active Tab:** White background, `#FF6B00` top accent line (3px), bold dark navy text, subtle drop shadow.
* **Inactive Tab:** Semi-transparent light grey background (`#E2E8F0`), slate text, hover elevation.

#### Module Form Specifications

1. **E-Faktur Download Card:**
   * Dropdown 1: Format Selection (`Invoice 2X-XXXXXX` vs `PSU-2X-XXXXXX`).
   * Dropdown 2: Key Type (`NPWP 16 Digit`, `NPWP 15 Digit`, `Key Faktur Pajak`).
   * Text Input: `Nomor Invoice` (Auto-formatted).
   * Text Input: `Key / NPWP Value`.
   * Buttons: `[ DOWNLOAD E-FAKTUR ]` (Orange Primary) | `[ RESET ]` (Outline Grey).

2. **Container / Manifest Search Cards (TPP, TPS, PJT, LCL, Depo D/O, Empty):**
   * Single or Dual Field Layout.
   * Input Field: Font family `JetBrains Mono` for crisp container code entry (e.g., `MSKU1234567`).
   * Quick-Action buttons for instantaneous submit.

### 3.2 Responsive Table UI Design

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│ SEARCH RESULTS: TPP Container (2 Records Found)           [ Export Excel ] [ Print ] │
├────────────┬─────────────┬───────────┬──────────┬─────────────┬─────────────────┤
│ Container  │ Size/Type   │ Consignee │ Date In  │ Status      │ SPPB Info       │
├────────────┼─────────────┼───────────┼──────────┼─────────────┼─────────────────┤
│ MSKU789012 │ 40' HC Dry  │ PT ABC... │ 2026-08-01│ [IN DEPO]   │ 123456/WBC/2026 │
│ SUDU345678 │ 20' Standard│ PT XYZ... │ 2026-07-29│ [RELEASED]  │ 654321/WBC/2026 │
└────────────┴─────────────┴───────────┴──────────┴─────────────┴─────────────────┤
```

* **Table Container:** Rounded corners (`8px`), subtle border (`#E2E8F0`), sticky header on scroll.
* **Badges:** Pill-shaped inline badges with distinct color coding (`#D1FAE5` green fill for In Depo, `#DBEAFE` blue fill for Released).
* **Mobile View:** Automatic transformation into stacked key-value cards when viewport width < 768px for optimal field readability without awkward pinching/zooming.

---

## 4. Frontend Code Implementation Standard

### 4.1 HTML & Inline CSS Structural Prototype (WeasyPrint Engine Compatible)

Below is the structured markup definition designed for the technical documentation system:

```html
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<style>
  @page {
    size: A4;
    margin: 15mm 12mm;
    background-color: #f8fafc;
  }
  body {
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    color: #0a192f;
    margin: 0;
    padding: 0;
    font-size: 10pt;
    line-height: 1.45;
  }
  .header-banner {
    background-color: #0a192f;
    color: #ffffff;
    padding: 20px 15px;
    margin: -15mm -12mm 15px -12mm;
    border-bottom: 4px solid #ff6b00;
  }
  .header-title {
    font-size: 18pt;
    font-weight: bold;
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  .header-subtitle {
    font-size: 10pt;
    color: #cbd5e1;
    margin-top: 4px;
  }
  .section-title {
    font-size: 13pt;
    font-weight: bold;
    color: #0a192f;
    border-left: 4px solid #ff6b00;
    padding-left: 8px;
    margin: 18px 0 10px 0;
  }
  .card {
    background-color: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    padding: 12px;
    margin-bottom: 12px;
  }
  .grid-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 8px;
  }
  .grid-table th {
    background-color: #0a192f;
    color: #ffffff;
    font-size: 8.5pt;
    text-align: left;
    padding: 6px 8px;
  }
  .grid-table td {
    font-size: 8.5pt;
    border-bottom: 1px solid #e2e8f0;
    padding: 6px 8px;
  }
  .badge {
    display: inline-block;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 7.5pt;
    font-weight: bold;
  }
  .badge-success { background-color: #d1fae5; color: #065f46; }
  .badge-info { background-color: #dbeafe; color: #1e40af; }
</style>
</head>
<body>

<div class="header-banner">
  <div class="header-title">PT Primamas Segara Unggul</div>
  <div class="header-subtitle">System Design Specification — Redesign Architecture</div>
</div>

<div class="section-title">1. Tracking & Portal Hub Layout Specification</div>
<div class="card">
  <p>The core tracking hub merges 7 distinct operational forms into a single high-efficiency tabbed component.</p>
  <table class="grid-table">
    <thead>
      <tr>
        <th>Tab Name</th>
        <th>Target Endpoint / Function</th>
        <th>Input Parameters Required</th>
        <th>Primary Users</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>E-Faktur</b></td>
        <td><code>/download-efaktur</code></td>
        <td>Invoice Type, Key Type, Invoice No, Tax Key/NPWP</td>
        <td>Finance / Billing</td>
      </tr>
      <tr>
        <td><b>TPP Search</b></td>
        <td><code>/search-tpp</code></td>
        <td>TPP Type (Full/LCL), Container/BL No</td>
        <td>Customs / EMKL</td>
      </tr>
      <tr>
        <td><b>TPS PLP Search</b></td>
        <td><code>/search-tps</code></td>
        <td>TPS Type, PLP / Container No</td>
        <td>Customs / EMKL</td>
      </tr>
      <tr>
        <td><b>PJT Search</b></td>
        <td><code>/search-pjt</code></td>
        <td>PJT Type, PLP / BL / Container No</td>
        <td>Courier / Logistics</td>
      </tr>
      <tr>
        <td><b>LCL Manifest</b></td>
        <td><code>/search-lcl</code></td>
        <td>Manifest Type, Container / Master BL No</td>
        <td>Import / Consignee</td>
      </tr>
      <tr>
        <td><b>Depo D/O</b></td>
        <td><code>/search-depo-do</code></td>
        <td>Container Number</td>
        <td>Truck Drivers / EMKL</td>
      </tr>
      <tr>
        <td><b>Empty Stock</b></td>
        <td><code>/search-empty</code></td>
        <td>Principle Code, Container Number</td>
        <td>Shipping Lines / Depot Ops</td>
      </tr>
    </tbody>
  </table>
</div>

</body>
</html>
```

---

## 5. Mobile & Field Usability Adaptation

1. **Gate / Field Conditions Optimization:**
   * High contrast mode enabled automatically under sunlight conditions.
   * Large numeric keypads invoked for container size/number inputs on mobile devices.

2. **Offline-Safe Notifications:**
   * Informative status messages if a field query times out due to cellular connectivity dips in port areas.
