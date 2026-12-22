This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Editing the site

- Colours, radius and easing: the `:root` block in `app/globals.css`
- Homepage text, products, jobs and talks: `content/data/home.ts`
- Homepage-only styles: `app/home.css` (scoped under `.home`)

## Notes with login (`/notes`)

The site is a static export, so sign-in and storage run on Supabase. Until it is
configured, the Notes link stays hidden and the site works as usual.

1. Create a project at supabase.com.
2. SQL Editor: run `supabase/notes.sql`. It creates the table and the row level
   security policy that limits every user to their own notes.
3. Authentication: turn off new user sign-ups, then add your own user
   (email + password) from the Users page.
4. Copy the project URL and the publishable (anon) key. Never use the
   `service_role`/secret key here: this site's code is public.
5. GitHub repo > Settings > Secrets and variables > Actions > Variables, add
   `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`, then re-run
   the deploy workflow. For local work, put the same two in `.env.local`.
