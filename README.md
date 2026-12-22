# Contact Manager

A contact directory built with Next.js, TypeScript and Supabase. Sign in to create, search, sort, edit and delete contacts. Search matches both names and email addresses.

Each contact belongs to one account. The [PostgreSQL migration](supabase/migrations/202612210001_contacts.sql) defines the table and row-level security policy.

## Run locally

1. Use Node.js 22 and npm. Create a Supabase project.
2. Run the [migration](supabase/migrations/202612210001_contacts.sql) once in the Supabase SQL Editor.
3. Install dependencies and create a local environment file.

```sh
npm ci
cp .env.example .env.local
```

4. Set `SUPABASE_URL` to your project URL and `SUPABASE_PUBLISHABLE_KEY` to the publishable key. Keep the service role key out of this app.
5. Run `npm run dev` and open [localhost:3000](http://localhost:3000). Register with an email you control. If email confirmation is enabled, follow the confirmation link before signing in.

## Verify contact ownership

Create a sample contact, edit it and refresh. Save the edit URL. Sign in with a second test account and confirm that the contact is absent and its edit URL is inaccessible. Return to the first account and delete the sample.

## Build and deploy

Run `npm run build` to check the production build. For Netlify, import the repository as a Next.js project and configure both environment variables for builds and functions. Set the Supabase Auth Site URL to the deployed HTTPS address. See [netlify.toml](netlify.toml).

## Credits

Adapted from [Dipesh Malvia’s Next.js tutorial](https://www.youtube.com/watch?v=LOmjWb9JfOI). This version replaces JSON Server with Supabase Auth and PostgreSQL.
