# Travel Roots

A full-stack travel agency website for Travel Roots (Dehiwala, Sri Lanka), built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui, Framer Motion, React Hook Form + Zod, and a Postgres database via Prisma. Includes a password-protected `/admin` panel for managing tours, blog posts, gallery photos, testimonials and site settings without touching code.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Database:** PostgreSQL via Prisma ORM (works with [Neon](https://neon.tech), [Supabase](https://supabase.com), or any Postgres host)
- **UI:** Tailwind CSS v4, shadcn/ui (Base UI), Framer Motion
- **Forms:** React Hook Form + Zod
- **Auth:** Single shared admin password, signed JWT session cookie (no third-party auth service)

## Local Development

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Set up environment variables**

   Copy `.env.example` to `.env` and fill in the values:

   ```bash
   cp .env.example .env
   ```

   - `DATABASE_URL` — a Postgres connection string. For local development or a free always-on database, create a free project at [neon.tech](https://neon.tech) or [supabase.com](https://supabase.com) and copy the connection string (make sure it includes `?sslmode=require`).
   - `ADMIN_PASSWORD` — the password used to log into `/admin`.
   - `ADMIN_SESSION_SECRET` — a random secret for signing the admin session cookie. Generate one with:
     ```bash
     node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
     ```
   - `NEXT_PUBLIC_SITE_URL` — your site's public URL (used in metadata, sitemap, JSON-LD). Use `http://localhost:3000` for local dev.

3. **Push the database schema and seed initial content**

   ```bash
   npm run db:push
   npm run db:seed
   ```

   This creates the tables and populates them with the original Travel Roots tours, blog posts, gallery images, testimonials and site settings, so the site works immediately.

4. **Run the dev server**

   ```bash
   npm run dev
   ```

   Visit [http://localhost:3000](http://localhost:3000) for the public site, and [http://localhost:3000/admin/login](http://localhost:3000/admin/login) for the admin panel.

## Admin Panel

Log in at `/admin/login` with the `ADMIN_PASSWORD` you set. From there you can:

- **Tours** — add, edit and delete tour packages (pricing, itinerary, inclusions/exclusions, images, tags).
- **Blog Posts** — publish and edit Travel Tips articles.
- **Gallery** — add or remove photos shown on the public gallery page.
- **Testimonials** — manage the reviews shown on the homepage.
- **Site Settings** — update contact info, phone numbers, hours, tagline and social links, shown across the whole site.

Image fields (hero images, gallery photos, blog covers) take an image **URL** — either a path to a file already in `/public/images`, or a link to an externally hosted image. There is no file upload yet; if you want direct image uploads later, wiring in a provider like Cloudinary or UploadThing is a natural next step.

Changes made in the admin panel go live immediately (no rebuild or redeploy needed) since all public pages read directly from the database on every request.

## Deploying to GitHub + Render (free tier)

This project is designed to run comfortably on Render's free web service plan, using a free external Postgres database (Render's own free Postgres expires after 30 days, so an external provider like Neon is used instead).

### 1. Push to GitHub

```bash
git init   # if not already a repo
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Create a free Postgres database

Create a free project at [neon.tech](https://neon.tech) (or [supabase.com](https://supabase.com)) and copy the connection string. Make sure it includes `?sslmode=require`.

### 3. Create the Render Web Service

In the [Render Dashboard](https://dashboard.render.com):

1. **New +** → **Web Service** → connect your GitHub repo.
2. Render will detect `render.yaml` in this repo and pre-fill the settings (Node runtime, `npm install && npm run build`, `npm start`, free plan). If not, set these manually:
   - **Runtime:** Node
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Plan:** Free
3. Add the environment variables (Render will prompt for these since they're marked `sync: false` in `render.yaml`):
   - `DATABASE_URL` — your Neon/Supabase connection string
   - `ADMIN_PASSWORD` — your chosen admin password
   - `ADMIN_SESSION_SECRET` — a random secret (same command as above)
   - `NEXT_PUBLIC_SITE_URL` — your Render URL, e.g. `https://travel-roots.onrender.com` (update this after the first deploy once you know the assigned URL, then redeploy)
4. Click **Create Web Service**. Render will install dependencies (which also runs `prisma generate` via the `postinstall` script) and build the app.

### 4. Push the schema and seed data against your production database

From your local machine, temporarily point `DATABASE_URL` in `.env` at the same Neon/Supabase database used in Render, then run:

```bash
npm run db:push
npm run db:seed
```

This only needs to be done once (or again if you change `prisma/schema.prisma`).

### Free tier notes

- Render's free web service **spins down after 15 minutes of inactivity** and takes 30-60 seconds to wake up on the next request. This is expected behavior on the free plan, not a bug.
- Neon's and Supabase's free Postgres tiers stay available indefinitely (unlike Render's own free Postgres, which is deleted after 30 days).
- All pages render dynamically (server-side, on every request) rather than being statically cached, so admin changes always show up immediately, at the cost of slightly slower response times than a fully static site.

## Project Structure

```
src/
  app/
    (site)/          # public site pages + layout (Navbar/Footer, DB-backed metadata)
    admin/
      login/          # admin login (unauthenticated)
      (dashboard)/     # protected admin panel (requires session)
    layout.tsx        # root layout (fonts, theme provider, <html>/<body>)
    actions.ts        # public contact/booking form Server Actions
  components/
    ui/               # shared UI (Navbar, Footer, shadcn components)
    sections/         # homepage sections
    admin/            # admin form components
    forms/            # public-facing forms (contact, booking inquiry)
  data/               # static copy + seed data source + TS types
  lib/
    db.ts             # Prisma client singleton (uses @prisma/adapter-pg)
    queries.ts        # DB read helpers used by public pages
    auth.ts           # admin session signing/verification
    env.ts            # site URL helper
  proxy.ts            # route protection for /admin/* (Next 16's renamed middleware)
prisma/
  schema.prisma       # Tour, BlogPost, GalleryImage, Testimonial, SiteSettings models
  seed.ts             # seeds the DB from src/data/*.ts
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Start the production server (after `build`) |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Push the Prisma schema to your database (no migration files) |
| `npm run db:seed` | Seed the database from `src/data/*.ts` |
| `npm run db:studio` | Open Prisma Studio to browse/edit data directly |
