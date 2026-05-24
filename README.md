# LearnFlow — Next-Gen Student Dashboard

A high-fidelity, animated student learning dashboard built with Next.js App Router, Supabase, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

## Getting Started

### 1. Clone and install

```bash
npm install
```

### 2. Set up Supabase

Create a free project at [supabase.com](https://supabase.com) and run this SQL to create the courses table:

```sql
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default now()
);

insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Code2'),
  ('Machine Learning Fundamentals', 42, 'Brain'),
  ('PostgreSQL Mastery', 90, 'Database'),
  ('System Design at Scale', 28, 'Layers');
```

### 3. Configure environment

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Architecture

### Server / Client Component Split

The application uses Next.js App Router's Server Component model:

- **`page.tsx`** — Pure Server Component. Renders the layout shell and wraps `<CourseGrid>` in a `<Suspense>` boundary.
- **`CourseGrid.tsx`** — Async Server Component. Calls `getCourses()` which talks directly to Supabase from the server. No client-side data fetching.
- **`courses.ts`** — Server-only data fetching module using the public Supabase JS client. Database credentials never reach the browser.
- All interactive components (`Sidebar`, `CourseCard`, `ActivityTile`, etc.) are marked `"use client"` and receive data as props from server parents.

This pattern ensures:
- Supabase credentials stay server-side
- Initial HTML is fully rendered with data (no loading flash for the page shell)
- Suspense provides granular loading states only for the dynamic course tiles

### Animation Architecture (Framer Motion)

- **Staggered entrance**: The bento grid tiles fade and translate up on load using `variants` and `staggerChildren`.
- **Spring hover**: Course cards use `whileHover` with `type: "spring", stiffness: 300, damping: 20` for tactile elevation.
- **`layoutId` animations**: Sidebar nav highlight and mobile bottom nav indicator use `layoutId` for smooth shared-layout transitions when the active item changes.
- **Progress bars**: Animated from 0% to the fetched value on scroll-into-view using `useInView`.
- All animations use `transform` and `opacity` exclusively — no layout-triggering properties.

### Responsive Design

| Breakpoint | Layout |
|---|---|
| > 1024px | Full sidebar (260px) + 12-column bento grid |
| 768–1024px | Collapsed sidebar (72px, icons only) + adjusted grid |
| < 768px | Hidden sidebar + bottom nav bar + single-column stacked layout |

---

## Security

- Supabase anon key is scoped to public read-only data via Row Level Security (RLS)
- Environment variables are never exposed to the client bundle
- Security headers set via `next.config.ts`: CSP, X-Frame-Options DENY, X-Content-Type-Options nosniff
- React JSX auto-escaping used throughout — no `dangerouslySetInnerHTML`
