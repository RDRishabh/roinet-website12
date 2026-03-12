# ROINET Solution — Website

A complete Next.js website redesign for ROINET Solution, built by **French Fry Features (Krish Goyal)**.

## Tech Stack

| Layer      | Technology            |
|------------|-----------------------|
| Framework  | Next.js 14 (App Router) |
| Styling    | Tailwind CSS          |
| Fonts      | Plus Jakarta Sans + Sora (Google Fonts) |
| Deployment | Vercel (zero-config)  |

## Project Structure

```
roinet-website/
├── app/
│   ├── layout.js              # Root layout (Navbar + Footer)
│   ├── globals.css            # Global styles + Tailwind
│   ├── page.js                # Home page
│   ├── services/page.js       # Services listing
│   ├── about/page.js          # About + Team + Timeline
│   ├── become-partner/page.js # Partner registration + Lead form
│   └── contact/page.js        # Contact + Inquiry form
├── components/
│   ├── Navbar.jsx             # Sticky, scroll-aware navigation
│   └── Footer.jsx             # Full-width footer with links
├── public/                    # Static assets (add logo, images here)
├── next.config.js
├── tailwind.config.js
├── vercel.json
└── package.json
```

## Pages

| Route              | Description                                      |
|--------------------|--------------------------------------------------|
| `/`                | Home — hero, stats, services, audience sections  |
| `/services`        | All 8 core services with detailed descriptions   |
| `/about`           | Mission, team, journey timeline, recognitions    |
| `/become-partner`  | Benefits, steps, lead capture form, FAQs         |
| `/contact`         | Contact form, office details, support channels   |

## Getting Started (Local)

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## Deploy to Vercel

### Option 1: Vercel CLI (Recommended)
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option 2: Vercel Dashboard
1. Push this project to a GitHub repository
2. Go to vercel.com → New Project
3. Import your GitHub repo
4. Vercel auto-detects Next.js — click Deploy
5. Add your custom domain in Project Settings → Domains

## Connecting Your Domain (roinetsolution.com)

1. In Vercel Dashboard → Project → Settings → Domains
2. Add `roinetsolution.com` and `www.roinetsolution.com`
3. Vercel will provide DNS records (usually A record + CNAME)
4. Update those at your domain registrar
5. SSL is provisioned automatically

## Customisation Checklist

- [ ] Replace placeholder phone/email in Footer and Contact page with real details
- [ ] Add real logo image to `/public/logo.png` and update Navbar
- [ ] Add real team photos to `/public/team/` and update About page
- [ ] Connect contact/partner forms to a backend API or email service (Resend, Nodemailer, etc.)
- [ ] Add Google Analytics / Meta Pixel in `app/layout.js`
- [ ] Add sitemap.xml for SEO (use `next-sitemap` package)
- [ ] Set up proper meta images (OG images) per page

## Design System

| Element      | Value                  |
|--------------|------------------------|
| Primary      | `#0F2D6B` (Navy)       |
| Accent       | `#F97316` (Orange)     |
| Success      | `#059669` (Green)      |
| Background   | `#F8FAFC` (Off-white)  |
| Body Font    | Plus Jakarta Sans      |
| Display Font | Sora                   |

---

Built by French Fry Features · Prepared for ROINET Solution
