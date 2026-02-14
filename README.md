# College Society Management System

Production-ready frontend for a premium SaaS College Society Management product.

## Stack

- **React 19** + **Vite 7** + **TypeScript**
- **Tailwind CSS 3.4+** (dark mode, custom theme)
- **Framer Motion** (animations, page transitions)
- **Lucide React** (icons)
- **Recharts** (line & doughnut charts)
- **React Router v6.4+** (lazy-loaded routes)
- **Context API** (theme, sidebar state)

## Features

- **Theme**: Light/Dark with `dark` class on `<html>`, animated sun/moon toggle, gradient backgrounds, localStorage persistence
- **Design**: 8px grid, `rounded-3xl`, glassmorphism cards, neon accent (#00f5ff, #a855f7), Inter font
- **Layout**: Collapsible glass sidebar (desktop) → bottom nav (mobile), navbar with search, notifications, profile, theme toggle
- **Pages**: Dashboard (stats, Recharts, activity, events), Societies (3D tilt cards), Events (capacity bars, status badges), AI (recommendations + sparkle)
- **Animations**: Page fade/slide, card hover scale + lift, sidebar width, button glow, floating chatbot bounce + ring pulse

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/   # ThemeToggle, GlassCard, StatCard, SocietyCard, EventCard, Sidebar, Navbar, Layout, FloatingChatbot
  context/     # ThemeContext, SidebarContext
  hooks/        # (for future custom hooks)
  pages/        # Dashboard, Societies, Events, AI
  index.css     # Tailwind + base styles
```
