# OM Technocrat Pvt. Ltd. Website

Production website for **OM Technocrat Pvt. Ltd.**, an IATF 16949:2016 certified automotive sheet metal components and seating frame manufacturer based in Nashik, Maharashtra, India (founded 1994).

This is a single-page scrolling website built with high-fidelity, custom-generated industrial design aesthetics, dark/light theme toggling, and interactive animations.

---

## ⚡ Key Features

* **Cyber-Industrial Aesthetic**: High-end industrial design featuring a custom background blueprint grid, warm highlights, and subtle laser scans.
* **Bi-Directional Theme Slider**: A custom hardware-inspired sliding toggle switch that transitions between the charcoal-metal Dark theme and a clean off-white Light theme.
* **Alternating Dark Sections**: Key sections (Clients, Equipment, Certifications, and Footer) are locked to a premium dark contrast theme for balanced visual hierarchy.
* **Laser Scanline Gallery**: Interactive gallery hover effect displaying an orange scanning sweep across shopfloor image tiles.
* **Viewport Scroll-Reveal**: Viewport-triggered fade-in and slide-up card staggering powered by `IntersectionObserver` (respects `prefers-reduced-motion`).
* **Scroll Progress Indicator**: Top-fixed gradient bar matching the active scroll percentage.
* **Formspree AJAX Submission**: Handles contact form inquiries asynchronously without page redirection, displaying responsive inline success/error overlays.
* **Responsive Layout**: Mobile-first design configured across standard media query breakpoints (480px / 768px / 1024px / 1440px).
* **WCAG AA Contrast Compliant**: Custom color selections ensure all text satisfies AAA/AA readability criteria (orange `#FF7421` text is strictly displayed on dark panels or with dark text on buttons).

---

## 🛠️ Tech Stack

* **Structure**: Semantic HTML5 (lazy-loading enabled)
* **Styling**: Vanilla CSS3 Custom Properties (CSS variables)
* **Logic**: Vanilla ES6 JavaScript (no heavy external libraries)
* **Fonts**: Space Grotesk (Headings) & Inter (Body) via Google Fonts API
* **Icons**: Optimized inline SVG structures (zero HTTP requests)
* **Form Handler**: Formspree API Integration
* **Map**: Dynamic Google Maps location embed

---

## 📁 File Structure

```text
om-technocrat-site/
├── index.html          # Main HTML markup and metadata
├── css/
│   └── styles.css      # Core theme variables, layouts, and animations
├── js/
│   └── main.js         # Navigation, scroll-reveals, lightboxes, and AJAX handlers
├── package.json        # NPM scripts configuration for local serving
└── assets/
    ├── img/            # High-resolution generated product/plant illustrations
    └── video/          # factory.mp4 drop zone
```

---

## 🚀 Setup & Installation

To run the project locally on your machine, you need **Node.js** installed.

1. **Clone the repository**:
   ```bash
   git clone https://github.com/VedKalantri/Om-Technocrat.git
   cd Om-Technocrat
   ```

2. **Start the local server**:
   ```bash
   npm run dev
   ```
   *This starts a static HTTP server in the project directory using `http-server`.*

3. **View the site**:
   Open **[http://127.0.0.1:8080](http://127.0.0.1:8080)** in your browser.

---

## 🔧 Customization & Production Deployment

Marked placeholders are commented with `<!-- TODO: replace ... -->` for easy editing.

### 1. Formspree Endpoint Configuration
To begin receiving messages from your contact form:
1. Log in to [Formspree](https://formspree.io) and create a new form.
2. Copy your form ID.
3. Open [index.html](index.html) and locate line 621:
   ```html
   <form id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST" ...>
   ```
4. Replace `YOUR_FORM_ID` with your real Formspree endpoint ID.

### 2. Media Swapping
Swap out the placeholder images in `assets/img/` with your actual photography assets:
* **Logo**: Link your SVG logo inside the navbar.
* **Hero Background Video**: Place your optimized `.mp4` file in `assets/video/factory.mp4`.
* **Plants**: Replace `plant_1.png`, `plant_2.png`, and `plant_3.png`.
* **Products**: Replace `product_seat_frames.png`, `product_suv_row_frames.png`, etc.
