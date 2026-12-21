# Contact Manager

A Next.js 16 contact directory with Supabase Auth and PostgreSQL. Users can register, sign in, search, sort, add, edit and delete contacts. Row-level security restricts records to their owner.

Adapted from [Dipesh Malvia’s Next.js tutorial](https://www.youtube.com/watch?v=LOmjWb9JfOI). This version uses Supabase instead of JSON Server.

## Setup

1. Create a new Supabase project. Run the SQL in `supabase/migrations/202612210001_contacts.sql` once in its SQL Editor.
2. Copy `.env.example` to `.env.local`. Set SUPABASE_URL to the project URL and SUPABASE_PUBLISHABLE_KEY to the publishable key. Never use a secret or service role key.
3. With Node.js 22 and npm, run `npm ci` and `npm run dev`. Open http://localhost:3000.
4. Register with an email you control. If email confirmation is enabled, follow the confirmation link and then log in.

## Netlify

Import this repository as a Next.js site. Set the same two variables for builds and functions before deploying. The build configuration is in netlify.toml. Set the Supabase Auth Site URL to the final HTTPS site URL. Use npm run build for local build checks.

## Verification

Create two test accounts. Add a contact as the first account, edit it and refresh. Sign in as the second account and verify that the first contact is absent and its edit URL is inaccessible. Sign back in as the owner and delete it.
