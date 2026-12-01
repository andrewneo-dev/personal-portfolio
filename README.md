# andrewneo.dev

My personal portfolio site: selected projects, experience, skills and a contact form.

**Live site:** [andrewneo.dev](https://andrewneo.dev)

## Built with

- [Next.js 15](https://nextjs.org) (App Router) and React 19
- TypeScript in strict mode
- Tailwind CSS v4
- Framer Motion for the hero entrance and project dialog
- A serverless contact endpoint that sends mail through [Resend](https://resend.com)
- Deployed on Vercel

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

## How it is organised

All content lives in one typed file, [`data/portfolio.ts`](data/portfolio.ts): the headline, projects, timeline, skills, FAQ and links. Components only read from it, so updating the site means editing that file.

```
app/
  layout.tsx            Root layout, font and SEO metadata
  page.tsx              Page composition
  globals.css           Theme tokens (colours, font)
  opengraph-image.tsx   Social share image
  api/contact/route.ts  Contact form endpoint
components/
  Navbar, Hero, Projects, ProjectModal, ProjectCover,
  Timeline, Skills, Contact, FAQ, Footer
data/
  portfolio.ts          All site content
```

To show a screenshot on a project card, put the image in `public/projects/` and set that project's `image` field in `data/portfolio.ts`.

## Contact form

The form posts to `app/api/contact/route.ts`, which validates the input, rejects bots with a honeypot field and sends the message through Resend. Set these environment variables in `.env.local` and on Vercel:

```bash
RESEND_API_KEY=re_xxxxxxxx
CONTACT_FROM_EMAIL="Portfolio <hello@yourdomain.com>"   # optional
```

Without a key, submissions are validated and logged on the server instead of emailed.

## Accessibility

- Respects `prefers-reduced-motion`
- Semantic landmarks, labelled form fields and visible keyboard focus
- Project dialog closes with Escape and returns focus to the card that opened it
