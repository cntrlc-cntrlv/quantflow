# QuantFlow AI — Project Overview

> **QuantFlow AI** is an AI-powered stock market analytics and portfolio management dashboard built with **Next.js 13**, **TailwindCSS**, **Shadcn UI**, a **Python Flask** backend, and **Supabase** (PostgreSQL) for data persistence. It provides real-time market insights, AI-driven chat assistance, a portfolio allocation engine, and a modern glassmorphism UI.

---

## Table of Contents

1. [Architecture at a Glance](#architecture-at-a-glance)
2. [Tech Stack](#tech-stack)
3. [Directory Structure](#directory-structure)
4. [Important Files & Their Purpose](#important-files--their-purpose)
   - [Root Configuration Files](#1-root-configuration-files)
   - [App Directory (Pages & Routing)](#2-app-directory--pages--routing)
   - [Library / Core Logic](#3-library--core-logic)
   - [Components](#4-components)
   - [Hooks](#5-hooks)
   - [Flask Backend](#6-flask-backend)
   - [Supabase / Database](#7-supabase--database)
5. [Data Flow](#data-flow)
6. [Design System](#design-system)
7. [How This File Differs from README](#how-this-file-differs-from-readme)

---

## Architecture at a Glance

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER / BROWSER                          │
│                  (Next.js Frontend @ :3000)                      │
│                                                                 │
│   ┌──────────┐  ┌───────────┐  ┌──────────┐  ┌──────────────┐  │
│   │  Home    │  │ Dashboard │  │ Markets  │  │ Quant Asst.  │  │
│   │  Page    │  │   Page    │  │  Page    │  │  (AI Chat)   │  │
│   └──────────┘  └─────┬─────┘  └──────────┘  └──────┬───────┘  │
│                       │                              │          │
│   ┌──────────┐  ┌─────┴─────┐  ┌──────────┐         │          │
│   │ Features │  │ Allocator │  │  About   │         │          │
│   │  Page    │  │   Page    │  │  Page    │         │          │
│   └──────────┘  └─────┬─────┘  └──────────┘         │          │
│                       │                              │          │
│              ┌────────┴──────────────────────────────┘          │
│              │  PortfolioContext (Global State)                  │
│              └────────┬──────────────────────────────           │
└───────────────────────┼─────────────────────────────────────────┘
                        │  HTTP (POST /api/chat, streaming)
                        ▼
              ┌─────────────────────┐
              │   Flask Backend     │
              │   (Python @ :5000)  │
              │   Groq LLM API     │
              └─────────┬───────────┘
                        │
                        ▼
              ┌─────────────────────┐
              │   Supabase (DB)     │
              │   PostgreSQL + RLS  │
              └─────────────────────┘
```

---

## Tech Stack

| Layer          | Technology                              | Purpose                                   |
|----------------|------------------------------------------|-------------------------------------------|
| **Frontend**   | Next.js 13 (App Router)                  | Server/Client rendering, file-based routing |
| **Styling**    | TailwindCSS 3.3 + `tailwindcss-animate`  | Utility-first CSS with animation support  |
| **UI Library** | Shadcn UI (Radix UI primitives)          | Pre-built accessible components           |
| **Charts**     | Recharts                                 | Data visualization (area, line charts)    |
| **Animations** | Framer Motion                            | Page transitions & micro-animations       |
| **Icons**      | Lucide React                             | Consistent icon set                       |
| **State Mgmt** | React Context API                        | Global portfolio state across pages       |
| **Backend**    | Python Flask + Flask-CORS                | REST API for AI chat                      |
| **AI / LLM**   | Groq API (Llama 3.1 8B Instant)          | Streaming AI chat responses               |
| **Database**   | Supabase (PostgreSQL)                    | User profiles, watchlists, portfolios, alerts |
| **Markdown**   | react-markdown + remark-gfm             | Rich text rendering for AI chat output    |
| **Build**      | Static Export (`next export`)            | Deployable to Netlify / GitHub Pages / CDN |

---

## Directory Structure

```
Quantflow/
│
├── app/                          # Next.js 13 App Router — all pages & layouts
│   ├── layout.tsx                # Root layout (HTML shell, providers, fonts)
│   ├── page.tsx                  # Landing / Home page
│   ├── globals.css               # Global styles, CSS variables, utility classes
│   ├── about/page.tsx            # About page
│   ├── allocate/page.tsx         # AI Allocator page
│   ├── dashboard/page.tsx        # Portfolio Dashboard page
│   ├── features/page.tsx         # Features showcase page
│   ├── markets/page.tsx          # Markets overview page
│   └── quant-assistant/page.tsx  # AI Chat Assistant page
│
├── components/                   # Reusable React components
│   ├── navigation.tsx            # Global top navigation bar
│   ├── charts/
│   │   └── candlestick-chart.tsx # Interactive stock chart (Recharts)
│   └── ui/                       # Shadcn UI + custom UI components
│       ├── glass-card.tsx        # Custom glassmorphism card component
│       ├── animated-ticker.tsx   # Scrolling stock ticker bar
│       ├── button.tsx            # Button (Shadcn)
│       ├── input.tsx             # Input (Shadcn)
│       ├── card.tsx              # Card (Shadcn)
│       ├── chart.tsx             # Chart wrapper (Shadcn)
│       ├── toast.tsx             # Toast notification (Shadcn)
│       ├── select.tsx            # Select dropdown (Shadcn)
│       ├── slider.tsx            # Slider (Shadcn)
│       ├── table.tsx             # Table (Shadcn)
│       ├── tabs.tsx              # Tabs (Shadcn)
│       └── ... (49 UI components total)
│
├── lib/                          # Core business logic & utilities
│   ├── portfolio-context.tsx     # Global portfolio state (Context Provider)
│   ├── allocator.ts              # Stock allocation algorithm
│   ├── supabase.ts               # Supabase client + TypeScript interfaces
│   └── utils.ts                  # Utility functions (cn helper)
│
├── hooks/                        # Custom React hooks
│   └── use-toast.ts              # Toast notification state management
│
├── flask_backend/                # Python backend
│   ├── app.py                    # Flask server with Groq AI chat endpoint
│   └── .env                      # Backend environment variables (GROQ_API_KEY)
│
├── supabase/                     # Database migrations
│   └── migrations/
│       └── 20251109..._create_quantflow_schema.sql
│
├── .env.local                    # Frontend env vars (Supabase keys)
├── package.json                  # NPM dependencies & scripts
├── next.config.js                # Next.js configuration
├── tailwind.config.ts            # TailwindCSS theme & design tokens
├── tsconfig.json                 # TypeScript configuration
├── postcss.config.js             # PostCSS plugins
├── components.json               # Shadcn UI configuration
├── .eslintrc.json                # ESLint settings
├── README.md                     # Setup & startup guide
├── IMPLEMENTATION_SUMMARY.md     # Feature-level summary of what was built
└── PROJECT_OVERVIEW.md           # ← This file (file-level reference)
```

---

## Important Files & Their Purpose

### 1. Root Configuration Files

| File | Purpose |
|------|---------|
| **`package.json`** | Defines all NPM dependencies (React 18, Next 13, Recharts, Framer Motion, Shadcn/Radix, Supabase, etc.) and scripts (`dev`, `build`, `start`, `lint`, `typecheck`). |
| **`next.config.js`** | Configures Next.js for **static export** (for CDN/Netlify hosting), disables image optimization (required for static export), enables trailing slashes, and ignores ESLint errors during build. |
| **`tailwind.config.ts`** | Extends the default Tailwind theme with a **custom HSL color system** mapped to CSS variables (primary, secondary, accent, muted, destructive, chart colors), custom animations (accordion open/close), and gradient utilities. |
| **`tsconfig.json`** | TypeScript compiler settings with path alias `@/*` pointing to the project root, enabling clean imports like `@/components/...` and `@/lib/...`. |
| **`postcss.config.js`** | Registers TailwindCSS and Autoprefixer as PostCSS plugins for the build pipeline. |
| **`components.json`** | Shadcn UI CLI configuration — defines component output directories, style preferences (default style, RSC support, TSX), and path aliases. |
| **`.env.local`** | Frontend environment variables: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` for Supabase connectivity. |
| **`.eslintrc.json`** | Extends `next/core-web-vitals` for Next.js-specific linting rules. |

---

### 2. App Directory — Pages & Routing

Next.js 13 App Router uses **file-based routing**. Each `page.tsx` inside a folder becomes a route.

| File | Route | Purpose |
|------|-------|---------|
| **`app/layout.tsx`** | — | **Root Layout**: Wraps the entire app with the `<html>` tag, sets dark mode (`class="dark"`), applies the **Inter** font, injects the `<PortfolioProvider>` context, and defines SEO metadata (title, description, keywords). Every page inherits this layout. |
| **`app/page.tsx`** | `/` | **Landing / Home Page**: The hero section with animated gradient text, platform statistics (500K+ users, $2.8B+ traded, etc.), feature highlight cards (AI Predictions, Real-Time Analytics, Risk Management, etc.), and call-to-action sections. Uses `GlassCard` and `AnimatedTicker` components. |
| **`app/dashboard/page.tsx`** | `/dashboard` | **Portfolio Dashboard**: Displays portfolio metrics (total value, day change, total gain, win rate), an interactive area chart (NIFTY 50 with timeframe toggles), AI insight signals with confidence scores, risk assessment indicators, and a top holdings table with Buy/Sell actions. Consumes `usePortfolio()` context for live portfolio data. |
| **`app/allocate/page.tsx`** | `/allocate` | **AI Stock Allocator**: Users enter a list of stock symbols, a principal amount, and a risk level (Low/Medium/High). The page fetches live prices via the Flask backend, runs the allocation algorithm (`performAllocation`), and displays results in a table. Includes an **"Add to Portfolio"** button that pushes allocations into the global portfolio state via `incorporateAllocation()`. |
| **`app/markets/page.tsx`** | `/markets` | **Markets Overview**: Shows top 5 gainers and top 5 losers with price/change/volume/market-cap data, 6 sector performance indicators, a stock search bar, a watchlist section, an earnings calendar, and a market news feed. Uses mock data. |
| **`app/quant-assistant/page.tsx`** | `/quant-assistant` | **AI Chat Assistant**: A real-time chat interface that connects to the Flask backend's `/api/chat` endpoint. Sends user messages and **streams** the AI response token-by-token. Features 4 quick-prompt buttons, a scrolling message history, and markdown rendering for rich AI output. |
| **`app/features/page.tsx`** | `/features` | **Features Showcase**: Displays 12 feature cards (Real-Time Analytics, AI Predictions, Technical Analysis, Portfolio Management, Instant Alerts, Risk Management, etc.) each with gradient icons, descriptions, and benefit lists. Static informational page. |
| **`app/about/page.tsx`** | `/about` | **About Page**: Company statistics, mission statement, 6 core values, 5 milestones (2020–2024), 4 team member profiles, and a careers section. Static informational page. |
| **`app/globals.css`** | — | **Global Stylesheet**: Defines the entire HSL color scheme as CSS custom properties (dark theme only), base resets, and custom utility classes (`glass-card`, `glass-card-hover`, `text-gradient`, `animate-glow`). Also includes the `@keyframes glow` animation. |

---

### 3. Library / Core Logic

| File | Purpose |
|------|---------|
| **`lib/portfolio-context.tsx`** | **Global State Manager**: Implements a React Context + Provider pattern to share portfolio data across all pages. Manages: `cashBalance`, `holdings[]` (symbol, name, shares, value, change), and derived `stats` (totalValue, dayChange, totalGain). Exposes 4 actions: `deposit()`, `buyStock()`, `sellStock()`, and `incorporateAllocation()`. Initializes with $50,000 cash and 5 demo holdings (AAPL, MSFT, GOOGL, AMZN, NVDA). |
| **`lib/allocator.ts`** | **Allocation Algorithm**: The core stock allocation engine. Defines `Stock` and `AllocationResult` TypeScript interfaces, risk multipliers (low: 0.75, medium: 1.0, high: 1.3), a signal scoring function based on volatility, and the `performAllocation()` function that distributes a principal amount across stocks weighted by their signal scores and risk tolerance. |
| **`lib/supabase.ts`** | **Database Client**: Creates and exports the Supabase client using environment variables. Also defines TypeScript interfaces for all database entities: `Profile`, `Watchlist`, `Portfolio`, `ChatMessage`, and `Alert` — ensuring type-safety for any future database operations. |
| **`lib/utils.ts`** | **Utility Functions**: Exports the `cn()` function that merges Tailwind CSS classes using `clsx` and `tailwind-merge`, preventing class conflicts. Used across all components for conditional styling. |

---

### 4. Components

#### Global Components

| File | Purpose |
|------|---------|
| **`components/navigation.tsx`** | **Top Navigation Bar**: A fixed-position, backdrop-blurred navbar with the QuantFlow AI logo, 7 navigation links (Home, Dashboard, AI Allocator, Markets, Quant Assistant, Features, About), active-state highlighting based on the current pathname, and a "Get Started" CTA button. Responsive — hides nav items on mobile via `hidden md:flex`. |

#### Chart Components

| File | Purpose |
|------|---------|
| **`components/charts/candlestick-chart.tsx`** | **Stock Price Chart**: An interactive area chart built with Recharts, displaying NIFTY 50 price data. Features 4 timeframe toggle buttons (1D, 1W, 1M, 1Y), a gradient fill under the curve, and a summary row showing Open, High, Low, and Volume. Uses mock-generated data with realistic random walks. |

#### Custom UI Components

| File | Purpose |
|------|---------|
| **`components/ui/glass-card.tsx`** | **Glassmorphism Card**: A reusable card with backdrop blur, transparent white background, and subtle border. Accepts `hover` (interactive hover effect) and `glow` (pulsing glow animation) props. Used as the primary container across all pages. |
| **`components/ui/animated-ticker.tsx`** | **Stock Ticker Bar**: A fixed-to-bottom scrolling ticker displaying 8 Indian stock symbols (INFY, HDFC, NIFTY50, JIOFIN, ITC, TITAN, TMPV, SENSEX) with prices, change percentages, and trend icons. Auto-scrolls infinitely using CSS keyframe animation and DOM cloning. |

#### Shadcn UI Components (`components/ui/`)

The `ui/` directory contains **49 components** from [Shadcn UI](https://ui.shadcn.com/) — a collection of accessible, unstyled Radix UI primitives wrapped with Tailwind. Key ones used in the project:

| Component | Usage |
|-----------|-------|
| `button.tsx` | Primary actions, timeframe toggles, navigation CTAs |
| `input.tsx` | Stock symbol entry, search fields, deposit amounts |
| `card.tsx` | Dashboard metric cards, info containers |
| `table.tsx` | Holdings table, allocation results |
| `tabs.tsx` | Tab navigation within pages |
| `select.tsx` | Risk level selection (Low/Medium/High) |
| `slider.tsx` | Interactive parameter controls |
| `toast.tsx` + `toaster.tsx` | Toast notifications ("Added to portfolio!") |
| `chart.tsx` | Chart container and theming wrapper |
| `dialog.tsx` | Modal dialogs |
| `badge.tsx` | Status labels, tags |
| `progress.tsx` | Loading & risk score bars |
| `scroll-area.tsx` | Scrollable chat message area |
| `separator.tsx` | Visual dividers |
| `skeleton.tsx` | Loading placeholder shimmer effects |

---

### 5. Hooks

| File | Purpose |
|------|---------|
| **`hooks/use-toast.ts`** | **Toast State Management**: An in-memory global toast notification system (inspired by `react-hot-toast`). Manages a queue of toasts with add/update/dismiss/remove actions via a reducer pattern. Used alongside the `toast.tsx` component to show success/error messages throughout the app. |

---

### 6. Flask Backend

| File | Purpose |
|------|---------|
| **`flask_backend/app.py`** | **AI Chat API Server**: A Flask application exposing a single `POST /api/chat` endpoint. Receives a user message, sends it to the **Groq API** (using the `llama-3.1-8b-instant` model) with a system prompt identifying it as "QuantFlow AI — a financial analysis assistant", and **streams** the response back as `text/plain` chunks. CORS is enabled for cross-origin requests from the Next.js frontend. |
| **`flask_backend/.env`** | Stores the `GROQ_API_KEY` secret for authenticating with the Groq LLM service. **Not committed to version control.** |

---

### 7. Supabase / Database

| File | Purpose |
|------|---------|
| **`supabase/migrations/20251109..._create_quantflow_schema.sql`** | **Database Schema Migration**: Creates 5 tables (`profiles`, `watchlists`, `portfolios`, `chat_history`, `alerts`) with UUID primary keys, foreign key relationships to `auth.users`, and full **Row Level Security (RLS)** policies ensuring users can only access their own data. Also creates performance indexes on `user_id` and `active` columns. |

---

## Data Flow

### 1. Portfolio Management Flow
```
User Action (Buy/Sell/Deposit)
   │
   ▼
Dashboard Page → usePortfolio() hook
   │
   ▼
PortfolioContext (lib/portfolio-context.tsx)
   │  Updates cashBalance & holdings state
   ▼
All consuming components re-render with new data
```

### 2. AI Allocation Flow
```
User enters stocks + principal + risk level
   │
   ▼
Allocator Page (app/allocate/page.tsx)
   │  1. Simulates price fetch (mock or Flask API)
   │  2. Calculates signal scores (lib/allocator.ts)
   │  3. Runs performAllocation()
   ▼
Results displayed in table
   │  User clicks "Add to Portfolio"
   ▼
incorporateAllocation() → PortfolioContext
   │  Holdings updated, unused cash added
   ▼
Dashboard reflects new holdings
```

### 3. AI Chat Flow
```
User types message in Quant Assistant
   │
   ▼
POST /api/chat → Flask Backend (flask_backend/app.py)
   │
   ▼
Groq API (llama-3.1-8b-instant, streaming)
   │
   ▼
Streamed text response → Rendered token-by-token
   │
   ▼
Displayed in chat UI with Markdown formatting
```

---

## Design System

### Color Palette (HSL CSS Variables)
| Token | HSL Value | Color | Usage |
|-------|-----------|-------|-------|
| `--primary` | `188 95% 42%` | Cyan | Buttons, links, active states, chart strokes |
| `--background` | `222.2 84% 4.9%` | Dark Navy | Page background |
| `--foreground` | `210 40% 98%` | Off-White | Primary text |
| `--secondary` | `217.2 32.6% 17.5%` | Slate | Cards, secondary surfaces |
| `--accent` | `188 95% 42%` | Cyan | Gradient endpoints, highlights |
| `--muted-foreground` | `215 20.2% 65.1%` | Muted Gray | Secondary text, labels |
| `--success` | `160 84% 39%` | Emerald | Positive changes, gains |
| `--warning` | `38 92% 50%` | Amber | Warnings, caution signals |
| `--destructive` | `0 84.2% 60.2%` | Red | Losses, errors, sell actions |

### Custom Utility Classes
| Class | Effect |
|-------|--------|
| `.glass-card` | Backdrop blur + semi-transparent white background + subtle border |
| `.glass-card-hover` | Glass-card with hover transition (opacity + border brightens) |
| `.text-gradient` | Gradient text from primary → accent |
| `.animate-glow` | Pulsing cyan glow animation on borders/shadows |

### Typography
- **Font**: Inter (via Google Fonts, loaded in `layout.tsx`)
- **Approach**: System-consistent, variable font with latin subset

---

## How This File Differs from README

| | `README.md` | `PROJECT_OVERVIEW.md` (this file) |
|-|-------------|-----------------------------------|
| **Focus** | Setup instructions & how to run | Architecture, file purposes & design decisions |
| **Audience** | New developer getting started | Developer understanding the codebase |
| **Content** | Prerequisites, install steps, env vars, service URLs | Every important file explained, data flows, tech stack rationale |
| **Depth** | Surface-level (what to type in terminal) | Deep (why each file exists, how they connect) |

---

*Last updated: February 18, 2026*
