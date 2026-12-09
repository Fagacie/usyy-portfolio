# Usman Abbas Adamu | Portfolio

Personal software engineering portfolio showcasing production web platforms, PHP/Laravel & Java backends, normalized 3NF & GIS databases, connected IoT systems, and verified academic/leadership credentials.

**Live Site:** [https://www.usyy-portfolio.tech](https://www.usyy-portfolio.tech)

---

## Stack

- **Framework:** React 19 + TypeScript + Vite 6
- **Routing:** React Router 7 (`createBrowserRouter`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with Dark & Light themes
- **Motion & UI:** Framer Motion (`motion/react`), Lucide React, Simple Icons, Sonner
- **Deployment:** Vercel (SPA rewrites + `/resume` and `/cert/*` routes via `vercel.json`)

---

## Pages

| Route | Description |
| :--- | :--- |
| `/` | Editorial portrait-led introduction, focused technology list, selected projects, featured IUP 2026 research, key achievements, concise about section, and contact links. |
| `/work` | Full archive of 11 engineering builds with Flagship Spotlight, category filters, instant search, and Visual / Index view modes. |
| `/projects/:slug` | Dedicated case studies with reading progress bar, Overview / Architecture / Deliverables deck, engineering trade-offs, and Prev/Next navigation. |
| `/about` | Centered editorial hero, tech marquee, and alternating vertical Story Timeline covering education, leadership, industry, and USYYTECH SOLUTIONS. |
| `/awards` | Alternating timeline of 7 verified credentials with category filtering and a keyboard-navigable document lightbox viewer (`Inspect` & `Download`). |
| `/contact` | Direct email copy, project brief form, and social/agency links. |

---

## Project Structure

```text
├── public/
│   ├── assets/
│   │   ├── certificates/      # Verified award & certificate documents
│   │   ├── resume.pdf
│   │   └── usman-abbas-adamu.png
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── routes.tsx
│   ├── components/
│   │   ├── BorderlessProjectCard.tsx
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   └── ThemeProvider.tsx
│   ├── data/
│   │   └── portfolio.ts       # Profile, 11 projects, 7 awards, timeline data
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── WorkPage.tsx
│   │   ├── CaseStudyPage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── AwardsPage.tsx
│   │   └── ContactPage.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── vercel.json
└── vite.config.ts
```

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Contact

- **Website:** [usyy-portfolio.tech](https://www.usyy-portfolio.tech)
- **Agency:** [USYYTECH SOLUTIONS](https://usyytechsolutions.vercel.app/)
- **GitHub:** [@Fagacie](https://github.com/Fagacie)
- **LinkedIn:** [linkedin.com/in/fagacie](https://www.linkedin.com/in/fagacie)
- **Email:** fagacie@gmail.com
