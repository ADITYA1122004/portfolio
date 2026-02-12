# Aditya Sharath - Creative Developer Portfolio

## 🚀 **Overview**

A modern, high-performance portfolio website designed for creative developers. Built with a focus on seamless user experience, visual storytelling, and clean code architecture. This project serves as a showcase of technical proficiency in React, modern CSS frameworks, and animation libraries.

The portfolio features a dark, immersive aesthetic with space-inspired parallax backgrounds, smooth scroll animations, and a responsive layout that adapts to all devices.

## ✨ **Key Features**

- **Immersive Visuals**: Custom parallax background animations that react to scroll behavior using `framer-motion`.
- **Performance First**: Built on Vite for lightning-fast HMR and optimized production builds.
- **Micro-Interactions**: Subtle hover states, smooth transitions, and reveal animations that enhance engagement.
- **Component-Based Architecture**: Modular design for maintainability and scalability.
- **Data-Driven Content**: All portfolio content (Experience, Projects, Skills) is centralized in `src/data/portfolio.ts`, making updates trivial without touching component logic.
- **Responsive Design**: Mobile-first approach using Tailwind CSS v4's utility classes.
- **Type Safety**: Fully typed with TypeScript interfaces for reliable data handling.

## 🛠 **Technology Stack**

- **Frontend Framework**: React 19 (Latest)
- **Build Tool**: Vite (v7)
- **Styling**: Tailwind CSS (v4)
- **Animation**: Framer Motion (v12)
- **Language**: TypeScript (v5)
- **Linting**: ESLint (v9)

## 📂 **Project Architecture**

The clear separation of concerns ensures that the project remains maintainable even as it scales.

```bash
src/
├── components/         # Reusable UI components
│   ├── Hero.tsx        # Landing section with introduction
│   ├── Timeline.tsx    # Vertical timeline for experience
│   ├── Projects.tsx    # Grid layout for project showcase
│   ├── Skills.tsx      # Bento-style skills display
│   └── ...             # Other section components
├── data/
│   └── portfolio.ts    # Single source of truth for all text & data
├── assets/             # Static assets (images, icons)
├── App.tsx             # Main layout & global animation orchestration
└── main.tsx            # Application entry point
```

## 🚀 **Getting Started**

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/portfolio.git
    cd portfolio
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Start development server**:
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## 🎨 **Customization Guide**

### Updating Content
Navigate to `src/data/portfolio.ts`. Here you will find exported objects and arrays for each section of the site.

**Example: Updating Experience**
```typescript
export const experience: ExperienceEntry[] = [
  {
    id: "1",
    role: "Your New Role",
    company: "Company Name",
    period: "Jan 2026 - Present",
    description: "Brief description of your responsibilities...",
  },
  // ...
];
```

### Styling Variations
Global styles are defined in `src/index.css`. The font family used is currently **Inter**. To change it:
1.  Import your font in `index.html` or `index.css`.
2.  Update the `--font-sans` variable in the `@theme` block in `src/index.css`.

## 📦 **Build & Deployment**

To create a production-ready build:

```bash
npm run build
```

This will generate a `dist` folder containing optimized HTML, CSS, and JS assets ready for deployment to platforms like:
- **Vercel** (Recommended for React/Vite)
- **Netlify**
- **GitHub Pages**

## 🔮 **Future Roadmap**

- [ ] **Blog Integration**: Add a Markdown-based blog section.
- [ ] **Theme Toggle**: Implement a light/dark mode switch.
- [ ] **Project Case Studies**: Dedicated pages for deep-diving into specific projects.
- [ ] **CMS Integration**: Connect to a headless CMS (like Sanity or Contentful) for easier content management.

---

*Documentation generated for Portfolio Quality Assurance.*
