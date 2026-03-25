# Naeem Khalid — Portfolio Website

Premium, production-ready portfolio built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Contact Form:** EmailJS
- **Deployment:** Vercel

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css          # Global styles + Tailwind
│   ├── layout.tsx           # Root layout with SEO metadata
│   └── page.tsx             # Main page with loader
├── components/
│   ├── Navbar.tsx           # Fixed navbar with scroll-spy + mobile menu
│   ├── Hero.tsx             # Full-viewport hero with typing animation
│   ├── About.tsx            # Two-column about with stats
│   ├── Skills.tsx           # Animated skill bars in 3 columns
│   ├── Projects.tsx         # Project cards grid
│   ├── Experience.tsx       # Vertical timeline
│   ├── Contact.tsx          # Contact cards + EmailJS form
│   ├── Footer.tsx           # Footer with social links
│   └── ScrollProgress.tsx   # Scroll progress bar + back-to-top
├── data/
│   └── portfolio.ts         # ← Edit this to update all content
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

## Configuring EmailJS (Contact Form)

1. Go to [https://www.emailjs.com](https://www.emailjs.com) and create a free account
2. Create an **Email Service** (Gmail, Outlook, etc.) — note the **Service ID**
3. Create an **Email Template** — note the **Template ID**
4. Get your **Public Key** from Account > API Keys
5. Open `components/Contact.tsx` and replace the placeholders:

```typescript
await emailjs.send(
  "YOUR_SERVICE_ID",    // ← Replace with your Service ID
  "YOUR_TEMPLATE_ID",   // ← Replace with your Template ID
  { ... },
  "YOUR_PUBLIC_KEY"     // ← Replace with your Public Key
);
```

**Recommended EmailJS template variables:**
- `{{from_name}}` — sender's name
- `{{from_email}}` — sender's email
- `{{message}}` — the message
- `{{to_name}}` — recipient name (Naeem Khalid)

## Customizing Content

All portfolio content is centralized in **`data/portfolio.ts`**. Edit this file to update:

- Personal info (name, email, social links, timezone)
- Stats (years experience, projects delivered)
- Skills and proficiency levels
- Projects (title, description, tech stack, status)
- Work experience (company, role, achievements, tech)

No need to touch any component files for content changes.

## Deploying to Vercel

### Option 1 — Vercel CLI

```bash
npm install -g vercel
vercel
```

### Option 2 — GitHub + Vercel Dashboard

1. Push the project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Vercel auto-detects Next.js — click **Deploy**
4. Your site is live in ~1 minute

### Custom Domain

In Vercel dashboard → Project → Settings → Domains → Add your domain.

## Performance & SEO

- SEO metadata configured in `app/layout.tsx` (title, description, OG tags)
- Google Fonts loaded via `<link>` in layout for optimal performance
- Framer Motion animations use `useInView` — only animate when visible
- All images use Next.js `<Image>` component where applicable
- `scroll-padding-top: 80px` accounts for fixed navbar on anchor links

## License

MIT — feel free to use this as a template for your own portfolio.
