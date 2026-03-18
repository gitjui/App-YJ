# yourjodi.com

A modern matchmaking platform for Indian professionals, built with Next.js and Supabase.

🔗 **Live App:** [https://www.yourjodi.com](https://www.yourjodi.com)

## Tech Stack

- **Framework:** Next.js (App Router, TypeScript)
- **Auth & Database:** Supabase
- **Styling:** Tailwind CSS + shadcn/ui
- **Deployment:** Vercel
- **Package Manager:** pnpm

## Features

- Email-based signup with verification flow
- Password reset with strength meter
- Account summary dashboard
- Profile management
- Responsive design across all pages

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm

### Setup

```bash
pnpm install
```

Create a `.env.local` file with your Supabase credentials (see `.env.example`):

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
pnpm build && pnpm start
```

## Project Structure

```
app/          # Next.js app router pages & API routes
components/   # Shared React components & UI primitives
hooks/        # Custom React hooks
lib/          # Supabase client & utilities
public/       # Static assets (logo, images)
supabase/     # Database schema
```

## License

Private – All rights reserved.
