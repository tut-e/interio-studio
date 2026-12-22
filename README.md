<div align="center">

**English** • [Русский](./README.ru.md)

</div>

# INTERIO STUDIO — Architecture & Interior Design Studio

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

[![Live Demo](https://img.shields.io/badge/Live_Demo-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://interio-studio-five.vercel.app/)

A multi-page architectural and interior design studio website focused on minimalist aesthetics, high-contrast typography, smooth animations, and seamless bilingual experience.

---

## Key Features

- **Multi-Page Routing & Dynamic Detail Views**: Dedicated pages for Home, About, Projects, Project Case Studies (`/projects/:slug`), Blog, Blog Articles (`/blog/:slug`), Privacy Policy, and Contact with automatic scroll restoration.
- **Interactive Cost Calculator & Consultation Form**: Real-time area slider (`25–450 m²`) and package selector (`Concept`, `Standard`, `Turnkey`) integrated directly into the consultation request form with instant Telegram Bot API submission.
- **Internationalization (`RU` | `EN`)**: Instant switching between Russian and English UI, currencies (`₽` / `$`), project specifications, and articles without page reload via `i18next`.
- **Interactive UI & Micro-interactions**:
  - Scroll-linked architectural animations powered by `motion` (`whileInView`, `useScroll`, `useTransform`);
  - Interactive Before/After comparison slider, filterable project gallery, and expandable FAQ accordions;
  - Ambient video backgrounds with instant poster fallbacks for zero layout shift.
- **Architectural Grid System**: Precision hairline borders, responsive typography, and custom brand identity elements (`INTERIO®`).

---

## Getting Started

1. **Clone the repository:**

```bash
git clone https://github.com/tut-e/interio-studio
cd interio-studio
```

2. **Install dependencies:**

```bash
npm install
```

3. **Configure environment variables: Create a .env file in the root directory by adding your Telegram bot credentials:**

```env
VITE_TG_BOT_TOKEN=your_bot_token
VITE_TG_CHAT_ID=your_chat_id
```

4. **Start the development server:**

```bash
npm run dev
```

## Project Architecture

The project is built with React, TypeScript, and Vite with a modular separation of pages, reusable UI sections, localized data structures, and styling.

## Directory Structure

```ASCII
src/
├── components/
│ ├── layout/     # Global layout wrappers (Header, Footer, ScrollToTop)
│ └── sections/   # Reusable page sections (Hero, PageHero, Portfolio, Calculator, FAQ, etc.)
├── data/     # Structured content & localization dictionaries (projects, blog, locales)
├── pages/    # Route-level page components (Home, About, Projects, ProjectDetail, Blog, Contact, Privacy)
├── App.tsx       # Application router and global layout shell
├── i18n.ts       # i18next configuration and language detection
├── index.css     # Tailwind CSS v4 setup, custom theme tokens, and base styles
└── main.tsx      # React DOM entry point
```

## Key Architectural Decisions

- **Data-Driven Content & Localization:** All copy, project case studies, blog articles, and calculator rates are centralized in `src/data/` and `i18next` namespaces, allowing content updates and language switching without touching component markup.
- **Reusable Hero & Section Architecture:** Shared layout primitives (`PageHero`, `ConsultationSection`, `FaqSection`) accept contextual props (`fadeBorders`, `showHeader`, `badgeTitle`) to adapt seamlessly across Home, inner pages, and Contact routes.
- **Direct Telegram Integration:** Consultation requests and calculated project estimates are formatted into Markdown payloads and dispatched directly from the client via the Telegram Bot API without requiring a separate backend server.
- **Performance-First Media Handling:** Background videos pair with static poster images and fade in via `onPlaying` state transitions to guarantee immediate first paint on both desktop and mobile viewports.
