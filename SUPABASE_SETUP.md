# Supabase setup for yourjodi.com

## 1) Create Supabase project
- Go to Supabase Dashboard and create a new project.
- Copy `Project URL` and `Publishable key` from Project Settings > API.
- Optional: copy `service_role` key if you want server-only elevated writes.

## 2) Create database table
- Open SQL Editor in Supabase.
- Run the SQL from `supabase/schema.sql`.

## 3) Configure environment variables
Create `.env.local` in project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
# Optional for server-side elevated access:
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
DATABASE_URL=your_postgres_connection_string
# Optional captcha (enable later when ready):
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your_turnstile_site_key
TURNSTILE_SECRET_KEY=your_turnstile_secret_key
# Optional signup API rate limit tuning:
SIGNUP_RATE_LIMIT_MAX=10
SIGNUP_RATE_LIMIT_WINDOW_MS=900000
```

## 4) Optional anti-spam now, verification later
- Captcha is optional by default. It activates only when both Turnstile keys are set.
- Rate limiting is always active on `/api/signup` and can be tuned with env vars.
- You can launch now with storage only, then enable captcha later by adding Turnstile keys.

## 5) Run app
```bash
npm run dev
```

Now signup form data is stored in Supabase table `user_signups` (cloud database), not local localhost storage.

## 6) Deploy to production (yourjodi.com)
- Push repo to GitHub.
- Import project in Vercel.
- Add the same environment variables in Vercel Project Settings.
- Deploy.
- In Vercel Domain settings, add custom domain `yourjodi.com` and follow DNS instructions from your domain registrar.
