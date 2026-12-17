# WebDocs — HTML, CSS & WordPress Reference

A documentation-style reference site for HTML tags, CSS properties, and WordPress/Elementor development. Built with Next.js, Tailwind CSS, and Prisma.

This project is tested with BrowserStack.

**Live site:** [https://web-docs-taibainstitute.vercel.app](https://web-docs-taibainstitute.vercel.app)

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
- **Database:** PostgreSQL via Prisma ORM (SQLite for local dev)
- **Auth:** Signed session cookies (jose) with admin lockout and optional authenticator 2FA
- **Code Editor:** CodeMirror 6 via @uiw/react-codemirror
- **Icons:** Lucide React

## Local Development

### Prerequisites

- Node.js 18+
- PostgreSQL (or use Neon/Supabase free tier)

### Setup

```bash
npm install
cp .env.example .env
# Edit .env with your PostgreSQL connection string
npx prisma db push
npx tsx prisma/seed.ts
npm run dev
```

**Default admin credentials:** `admin@webdocs.dev` / `admin123`

## Deployment (Vercel)

The project is connected to Vercel via GitHub for auto-deployment.

### Required Steps

1. **Set up a PostgreSQL database** — Use [Neon](https://neon.tech) (free), [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres), or [Supabase](https://supabase.com)

2. **Add environment variables in Vercel dashboard:**
   - `DATABASE_URL` — Your PostgreSQL connection string
   - `AUTH_SECRET` — A random string for session encryption

3. **Initialize the database** — Visit `https://your-site.vercel.app/api/setup` once to seed initial data

4. **Login** at `/admin/login` with `admin@webdocs.dev` / `admin123`

### Troubleshooting

If builds are blocked with `TEAM_ACCESS_REQUIRED`:
- Go to Vercel dashboard → switch to your personal account (not team)
- Or accept the team invite at Vercel dashboard → Teams

## Project Structure

```
src/
├── app/
│   ├── page.tsx         # Home page
│   ├── html/            # HTML reference
│   ├── css/             # CSS reference
│   ├── wordpress/       # WordPress topics
│   ├── admin/           # Admin panel (login-protected)
│   └── api/             # API routes (auth, setup)
├── components/          # Navbar, Footer, ThemeProvider, CodeEditor
└── lib/                # Prisma client, auth config, server actions
```

## API Endpoints

- `POST /api/auth/[...nextauth]` — NextAuth authentication
- `GET /api/setup` — Initialize database with seed data (admin user + content)

## License

Released under the [MIT License](LICENSE).
