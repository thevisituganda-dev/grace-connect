# Grace Connect

Standalone Grace Connect website and member portal for Grace Calvary Christian Ministry.

## Stack
- Vite static frontend
- Supabase Auth for email/password authentication
- Supabase Postgres for member profiles with Row Level Security
- Vercel for hosting

## Registration fields
Full name, email, password, confirm password, village where the church is found, district or county, region, country, and pastor's name. No phone number is collected.

## 1. Create the Supabase project
1. Create a project at https://supabase.com.
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Project Settings → API, copy the Project URL and publishable/anon key.
4. In Authentication → URL Configuration, add your future Vercel domain to the allowed redirect URLs.

## 2. Configure environment variables
Copy `.env.example` to `.env.local` and enter:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Only the public/publishable anon key belongs in the frontend. Never put a Supabase service-role key in browser code or commit it to Git.

## 3. Run locally
```bash
npm install
npm run dev
```

## 4. Deploy to Vercel
1. Push this folder to a private GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Add the two environment variables from `.env.local` in Vercel Project Settings → Environment Variables.
5. Deploy, then add the resulting domain to Supabase Auth → URL Configuration.

## Important
- The original AppDeploy website is not changed by this project.
- Supabase email confirmation settings are controlled in the Supabase dashboard.
- Test account creation, email confirmation, sign-in, sign-out and profile access before sharing the site publicly.
- This starter includes member sign-up, sign-in and a basic profile page. It does not yet include admin tools, ministry event management, chat, or file uploads.
