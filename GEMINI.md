# A Generative Slice — Web Application & Corporate Portal
## Master Agent Memory & Operational Context

This file serves as the persistent memory and technical specification for AI assistants (Antigravity CLI, Claude Code) working on the main corporate web portal across any device.

---

## 🚀 1. Entity & Brand Identity

- **Entity**: **A Generative Slice (AGS)**
- **Domain**: [https://agenerativeslice.com](https://agenerativeslice.com)
- **CEO & Managing Director**: **Mohammed Hussain** (`smdhussain06`, `smdhussain@agenerativeslice.com`)
- **Core Offering**: **Dedicated Embedded AI & Tech Wing (Monthly Partnership)** — auditing client companies end-to-end and operating their full technical & growth side under three divisions: Brand/Web/Daily AI Content (**Rio**), Lead Gen/Client Pitching/Conversion (**Jax**), and Multi-Team Process Automation & Deep Tech (**Arlo**). **Strict Policy: NEVER display public budgets or pricing tiers on the website.**
- **Active Monthly Partners**: LiteLab Design Consultants LLP (6+ months, 35-person multi-division practice), NAS Design & Construction (web + daily AI video content pipeline), Your Huckleberry (`yourhuckleberry.in`, web + SEO + automated pitching + Meta Ads).
- **MSME Registration**: `UDYAM-TN-02-0471493` (Micro-Enterprise, Govt. of India).
- **Brand Colors**:
  - Primary Orange: `#FF8C1A`
  - Dark Accent: `#D97008`
  - Deep Slate/Navy: `#0f172a` / `#1e293b`

---

## 🛠️ 2. Technology Stack

- **Framework**: React 19 (`react`, `react-dom`)
- **Language**: TypeScript 5.9
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS v4 with PostCSS & Autoprefixer
- **Motion & FX**: Framer Motion & tsParticles
- **Icons**: Lucide React & React Icons
- **Routing**: React Router DOM v7
- **Deployment**: GitHub Actions CI/CD to GitHub Pages (`main` branch)

---

## 📁 3. Directory Layout

```
A-generative-slice/
├── .github/workflows/    # CI/CD deployment pipelines
├── public/               # Static public assets, favicon, robots.txt
├── src/
│   ├── components/       # Reusable UI components (Navbar, Hero, Footer, FeatureCards)
│   ├── pages/            # Page views (Home, Work, Services, Contact, About)
│   ├── styles/           # Global styles and Tailwind configuration
│   ├── App.tsx           # Application route definitions
│   └── main.tsx          # Application entry point
├── package.json
└── vite.config.ts
```

---

## 💡 4. Cross-Repository Relationships

- **Documentation & Legal Contracts**: Managed in `SliceDAM` (`documentation-and-management`), containing all client agreements (Litelab, Askans Group, etc.), financial statements, and statutory filings.
- **Client Automation Hubs**:
  - `litelabmailbox`: Autonomous Zoho Mail MCP agent for LiteLab Design Consultants LLP.
  - `lead-generation`: Multi-channel outreach and client lead scrapers.
  - `a-generative-slice-business-dashboard`: Internal metrics and revenue performance trackers.
