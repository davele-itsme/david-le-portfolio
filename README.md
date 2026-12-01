<div align="center">

# 🌙 David Le | Portfolio

**Vietnamese software engineer based in Europe**  
*Senior Software Engineer, Payments & Acquiring · Product Builder · FinTech & Systems*

### 👉 [Visit the Live Portfolio](https://dave-le.com/)

<br />

[![David Le Portfolio Walkthrough](docs/screenshots/portfolio-preview.gif)](https://dave-le.com/)

</div>

---

## 👋 Overview

Personal portfolio website built with **Astro** and **React**, featuring a calm night-sky aesthetic, smoked-crystal glass cards, desktop full-page section transitions (with native vertical scroll on mobile/tablet), and an interactive `parallax-js` moon backdrop.

---

## ✨ Sections

- **🏠 Home (`#main`):** Animated hero introduction, rotating role highlights (`react-typed`), and current role card at **Mews**, building merchant acquiring for Mews Financial Services' EEA Electronic Money Institution (EMI) licence granted by De Nederlandsche Bank in 2026.
- **📖 My Story (`#about` & `#journey`):** Interactive two-slide alternating timeline spanning **2010–2026**:
  - **2025 – 2026 · Current:** Product Builder (Acquiring Tech Lead) at [Mews](https://www.mews.com/en/products/payments)
  - **2023 – 2025:** Senior Software Engineer at Mews (scaling payments across 85+ countries & 15,000+ businesses, SEPA Direct Debit, DDD)
  - **2023 – 2024:** C# Coach & Mentor at [Czechitas](https://www.czechitas.cz) (mentoring women in IT)
  - **2021 – 2023:** Software Engineer at Mews (Apple Pay, Google Pay, iDEAL, payment automation)
  - **2020 – 2021:** Software Engineer Intern at [Kamstrup](https://www.kamstrup.com) (smart-metering analytics & backend services)
  - **2018 – 2022:** Software Engineering at [VIA University College](https://en.via.dk) in Denmark
  - **2010 – 2018:** General Education at [Gymnasium of František Palacký](https://www.gfp.cz/)
- **🛠️ Projects & Craft (`#work`):** Asymmetric bento grid with an **Engineering Profile** capability table (*C# / .NET & Java*, *Domain-Driven Design*, *Payments & EMI Acquiring*, *AI Agent Workflows*, *Rust & TypeScript*) and selected GitHub projects:
  - [Czechitas C# Lectures](https://github.com/davele-itsme/Czechitas-CSharp-2-2024) - Structured C# curriculum and hands-on coding materials
  - [SCRUM Management Tool](https://github.com/davele-itsme/Semester-project-3) - Three-tier collaborative platform in Java & .NET Core
  - [Castle Road](https://github.com/davele-itsme/Castle-road) - Isometric 3D game engineered in Unity with C#
  - [Sharestead](https://github.com/davele-itsme/Sharestead) - Community Android app built with Java, Firebase & Maps

---

## 🧱 Tech Stack

- **Framework:** [Astro](https://astro.build/) (`^7.4.13`) + [`@astrojs/react`](https://docs.astro.build/en/guides/integrations-guide/react/) (`^7.1.9`) + [`@astrojs/sitemap`](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
- **UI & Interactions:** React 18, `parallax-js`, `react-typed`, `react-icons`
- **Styling:** Custom CSS (`src/styles/layout.css`, `src/styles/typography.css`) with Futura & Varela fonts
- **Deployment:** GitHub Pages via `.github/workflows/deploy.yml` (`https://dave-le.com/`)

---

## 📁 Project Structure

```text
├── config/
│   └── index.js                # Site metadata and navigation config
├── public/                     # Static assets (moon, stars, clouds, profile, CNAME, manifest)
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Floating navigation island & contact popover
│   │   ├── JourneyTimeline.jsx # Two-slide interactive career timeline
│   │   ├── Moon.jsx            # Parallax night-sky moon stage
│   │   ├── PortfolioApp.jsx    # Main section layout & hero stage
│   │   └── ProjectsAndSkills.jsx # Bento grid for capabilities & projects
│   ├── data/
│   │   └── timeline.js         # Career timeline milestone data
│   ├── hooks/
│   │   └── useSectionNavigation.js # Wheel, keyboard, touch & hash navigation hook
│   ├── layouts/
│   │   └── BaseLayout.astro    # HTML shell, SEO & Open Graph metadata
│   ├── pages/
│   │   ├── index.astro         # Entry page
│   │   └── 404.astro           # Custom 404 page
│   └── styles/
│       ├── layout.css          # Modular CSS entry manifest
│       ├── base.css / header.css / hero.css / timeline.css / projects.css / moon.css / responsive.css
│       └── typography.css
└── astro.config.mjs            # Astro & custom domain site configuration
```

---

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Build static production site into ./dist
npm run build

# Preview production build locally
npm run preview

# Format source files with Prettier
npm run format
```

---

## 📬 Let's Connect

- **🌐 Website:** [dave-le.com](https://dave-le.com/)
- **💼 LinkedIn:** [linkedin.com/in/dave-le](https://www.linkedin.com/in/dave-le/)
- **🐙 GitHub:** [github.com/davele-itsme](https://github.com/davele-itsme)
- **✉️ Email:** [ledaodavid@gmail.com](mailto:ledaodavid@gmail.com)

---

<div align="center">
  <sub>Licensed under the <a href="LICENSE">BSD 3-Clause License</a> · © David Le</sub>
</div>
