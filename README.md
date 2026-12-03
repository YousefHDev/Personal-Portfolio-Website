# Yousef Hesham — Portfolio

> A fast, dependency-free static portfolio website for **Yousef Hesham**, a backend-focused Full Stack JavaScript developer based in Cairo, Egypt.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://yousefheshamportfolio.vercel.app)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## 📖 About

A fast, dependency-free static portfolio built with **semantic HTML5**, **CSS3**, and **vanilla JavaScript**. No frameworks, no build step — just open it in a browser.

### ✨ Key Features

- 🌙 **Dark professional theme** with subtle gradients
- 📱 **Fully responsive layout** (mobile → desktop)
- 🧭 **Scroll-spy navigation** & reveal animations
- 📊 **Animated stat counters**
- 🎮 **El-DoD PlayStation Café case study** with screenshot gallery (WebP + JPG fallback)
- ✉️ **Working contact form** (mailto fallback) — no backend required
- 📄 **Two downloadable ATS-friendly CVs** (Backend & Full Stack versions)

---

## 🛠 Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Markup** | HTML5 (semantic markup) |
| **Styling** | CSS3 (custom properties, grid, flexbox, media queries) |
| **Scripting** | Vanilla JavaScript (IntersectionObserver, DOM APIs) |
| **Icons** | Font Awesome 6.5 (CDN) |
| **Fonts** | Google Fonts (Inter, JetBrains Mono) |

---

## 📂 Project Structure

```text
├── index.html          # Single-page markup (all sections)
├── style.css           # Design system & responsive styles
├── script.js           # Interactions: nav, gallery, animations, contact
├── assets/
│   └── images/eldod/   # El-DoD case-study screenshots (.jpg + .webp)
├── image/              # Profile photo & other project screenshots
├── Yousef_Hesham_Backend_Developer_CV.pdf
└── Yousef_Hesham_FullStack_Developer_CV.pdf
🚀 Local Development
No build tools required. You can run the project using one of the following methods:

Option 1 — Open Directly
bash
# macOS
open index.html

# Windows
start index.html
Option 2 — Local Static Server (Recommended)
bash
npx http-server -p 8080
# Then visit: http://localhost:8080
🌐 Deployment (GitHub Pages)
The site uses only relative paths, so it works on GitHub Pages out of the box:

Push this repository to GitHub.

Go to Settings → Pages → Source: Deploy from a branch → main / root.

Your site will be available at https://<username>.github.io/<repo-name>/.

Note: The CV download links are relative (Yousef_Hesham_..._CV.pdf), so they keep working under the Pages sub-path automatically.

📬 Contact
The contact form composes a pre-filled email via mailto: — no backend or API keys needed.

📧 Email: adhamh430@gmail.com

📱 Phone: +20 109 541 9595

📍 Location: Cairo, Egypt

📄 License
© Yousef Hesham. All rights reserved.
