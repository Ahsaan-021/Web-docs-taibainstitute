# WebDocs — HTML, CSS & WordPress Reference

A documentation-style reference site for HTML tags, CSS properties, and WordPress/Elementor development. Built with Next.js, Tailwind CSS, and Prisma (SQLite).

## Features

- **HTML Reference** — Browse HTML tags with descriptions, code examples, and a live "Try it yourself" editor
- **CSS Reference** — Learn CSS properties and selectors with interactive examples
- **WordPress + Elementor** — Step-by-step topic-based guides for WordPress development
- **Admin Panel** — Full CRUD management for all content (login-protected)
- **Light/Dark Mode** — Theme toggle with system preference detection
- **Live Code Editor** — Built-in CodeMirror editor with instant preview

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Database:** SQLite via Prisma ORM
- **Auth:** NextAuth v5 (credentials provider)
- **Code Editor:** CodeMirror 6 via @uiw/react-codemirror
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Required variables:

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | SQLite database path | `file:./dev.db` |
| `AUTH_SECRET` | NextAuth encryption secret | Any random string |

### Database Setup

```bash
npx prisma db push
npx tsx prisma/seed.ts
```

The seed script creates an admin user and populates initial HTML, CSS, and WordPress content.

**Default admin credentials:** `admin@webdocs.dev` / `admin123`

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── (public)/       # Public-facing pages
│   │   ├── page.tsx    # Home page
│   │   ├── html/       # HTML reference page
│   │   ├── css/        # CSS reference page
│   │   └── wordpress/  # WordPress topics page
│   ├── admin/          # Admin panel (login-protected)
│   │   ├── login/      # Admin login page
│   │   ├── dashboard/  # Admin dashboard
│   │   ├── html/       # HTML CRUD
│   │   ├── css/        # CSS CRUD
│   │   ├── wordpress/  # WordPress CRUD
│   │   └── media/      # Media uploads
│   └── api/auth/       # NextAuth route handler
├── components/         # Shared components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ThemeProvider.tsx
│   └── CodeEditor.tsx
└── lib/               # Utilities
    ├── prisma.ts      # Prisma client
    ├── auth.ts        # NextAuth config
    └── actions.ts     # Server actions
```

## Deployment

The project is configured for Vercel deployment via GitHub. Push to `main` branch triggers auto-deployment.

For Vercel deployment, update `DATABASE_URL` to a PostgreSQL database (e.g., Vercel Postgres, Neon, or Supabase) and update the Prisma schema provider accordingly.
