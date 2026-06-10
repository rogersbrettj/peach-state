# Peach State Pressure Washing

Mobile-first Next.js website for a local concrete pressure washing company serving Peachtree City and nearby communities.

## Local development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Quote form email setup

The form is ready to post directly to Formspree:

1. Create a form at [formspree.io](https://formspree.io/).
2. Copy `.env.example` to `.env.local`.
3. Replace `your-form-id` with the Formspree form ID.
4. Add the same `NEXT_PUBLIC_FORMSPREE_ENDPOINT` variable in Vercel.

After a successful email submission, the form displays:

> Thanks! We received your quote request and will reach out soon.

Without an endpoint, the site clearly directs visitors to call or text instead of showing a false confirmation.

## Deploy

Import the repository into Vercel, add the form environment variable, and deploy. All routes are statically generated and include page metadata, Open Graph data, sitemap, robots, and LocalBusiness schema.
