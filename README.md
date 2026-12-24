# Emergence IT Solutions — Corporate Website

**Innovate. Build. Transform.**

The official website of **Emergence IT Solutions**, a software development and technology solutions business based in Pune, Maharashtra, India.

It is a fully static website: no server, database, paid API or login. It runs free on Vercel (or any static host), and all company details are edited in one file.

---

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, static export) |
| UI | React 19, TypeScript, Tailwind CSS 4 |
| Animation | Framer Motion (lazy-loaded, respects reduced-motion) + CSS animations |
| Icons | Lucide React, plus brand logos from [Simple Icons](https://simpleicons.org) (CC0) |
| Fonts | Plus Jakarta Sans (headings) and Inter (body), self-hosted via `next/font` |
| Hosting | Vercel, or any static host (Netlify, Cloudflare Pages, GitHub Pages, …) |

---

## 1. Update company details (one file)

Open **`config/company.ts`** and fill in:

```ts
contact: {
  email: "hello@yourdomain.com",
  phone: "+91 98765 43210",
  whatsapp: "+91 98765 43210",
  hours: "Monday – Saturday, 10:00 AM – 7:00 PM IST",
},
social: {
  linkedin: "https://www.linkedin.com/company/your-page",
  github: "https://github.com/your-account",
  instagram: "", x: "", facebook: "", youtube: "",
},
siteUrl: "https://your-project.vercel.app",
```

- **Empty values are hidden automatically.** The floating WhatsApp, call and email buttons, the footer and contact-page entries, and the "Send via WhatsApp / Email" enquiry buttons each appear only once a valid value is set.
- **Until an email or WhatsApp number is configured**, visitors can still fill in the enquiry form and copy the generated message, but they have no way to send it. Add at least one before you share the site.
- `siteUrl` is used for canonical URLs, the sitemap, robots.txt, structured data and social previews. You can also set the `NEXT_PUBLIC_SITE_URL` environment variable (see `.env.example`), which takes priority.

Other content lives in `data/`:

| File | Content |
| --- | --- |
| `data/services.ts` | 15 service pages (headline, overview, capabilities, benefits, process, technologies, FAQs) |
| `data/solutions.ts` | 15 business-solution pages (challenges, features, customization, sample dashboard) |
| `data/industries.ts` | 12 industries |
| `data/technologies.ts` | Technology categories shown on the Technologies page |
| `data/portfolio.ts` | Demo projects (replace or extend with real projects when delivered) |
| `data/home.ts` | Why Choose Us, development process and homepage FAQs |

Adding an item to `services.ts`, `solutions.ts` or `portfolio.ts` automatically creates its page, navigation entry and sitemap entry.

---

## 2. Run locally

Requirements: **Node.js 20.9 or newer** and npm.

```bash
npm install        # install dependencies
npm run dev        # start the dev server at http://localhost:3000
npm run build      # production build → static site in the /out folder
npm start          # preview the built /out folder locally
npm run lint       # TypeScript type check
```

---

## 3. Upload to GitHub

1. Create a new, empty repository on [github.com/new](https://github.com/new), for example `emergence-it-solutions`. Do not add a README.
2. In this project folder, run:

```bash
git init
git add .
git commit -m "Initial commit: Emergence IT Solutions website"
git branch -M main
git remote add origin https://github.com/<your-username>/emergence-it-solutions.git
git push -u origin main
```

`node_modules`, `.next` and `out` are already excluded by `.gitignore`.

---

## 4. Deploy on Vercel (free)

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. Click **Add New → Project** and import the repository.
3. Vercel detects Next.js automatically. Keep the defaults (Build command `next build`; no environment variables are required).
4. Click **Deploy**. Your site will be live at `https://<project-name>.vercel.app`.
5. Update `siteUrl` in `config/company.ts` to that address, then commit and push. Vercel redeploys on every push to `main`, and every pull request gets a preview URL.

**Adding a custom domain later:** Vercel → Project → Settings → Domains → add your domain and follow the DNS instructions. Then set `siteUrl` (or `NEXT_PUBLIC_SITE_URL`) to the new domain and redeploy. No other changes are needed.

> **Note on commercial use:** Vercel's free *Hobby* plan is for personal, non-commercial use. Once the website is used commercially for the business, either upgrade to a paid Vercel plan or move to a free host whose terms allow commercial use (see below). The site is a static export, so moving hosts takes only a few minutes. Always check each provider's current terms.

---

## 5. Alternative static hosting

`npm run build` produces a complete static website in **`/out`**. Upload that folder to any static host:

| Host | Setup |
| --- | --- |
| **Cloudflare Pages** | Connect the GitHub repo → Framework preset *Next.js (Static HTML Export)* → Build command `npm run build` → Output directory `out`. |
| **Netlify** | Connect the repo → Build command `npm run build` → Publish directory `out`. |
| **GitHub Pages** | Use a GitHub Action that runs `npm ci && npm run build` and publishes `out`. If the site is served from a sub-path (`username.github.io/repo`), add `basePath: "/repo"` in `next.config.ts`. A custom domain does not need this. |
| **Any web server / cPanel** | Upload the contents of `out/` to the public web root. |

URLs use trailing slashes (`/services/website-development/`) so each page is a folder with `index.html`, which works on every static host. A `404.html` page is included.

---

## 6. How the enquiry form works (no backend)

1. The visitor fills in the form. All validation happens in the browser.
2. The site builds a formatted project-enquiry message for the visitor to review.
3. The visitor chooses **Send Enquiry via WhatsApp** (opens `wa.me` with the message pre-filled) or **Send Enquiry via Email** (opens their mail app through a `mailto:` link). A **Copy Message** option is always available.
4. The page tells the visitor clearly that the enquiry is only complete once they press *Send* in WhatsApp or their email app. No fake "success" message is shown.

Nothing is stored. The site has no database and never writes form data to cookies or localStorage. Links such as `/contact/?solution=CRM%20Software&type=demo` pre-select the service and mark the enquiry as a demo request. The Solutions pages use these links for their *Request a Demo* and *Request a Quote* buttons.

---

## 7. SEO features

- Unique title, meta description, keywords and canonical URL on every page
- Open Graph and Twitter card metadata, with a share image at `public/og-image.png` (1200×630; replace it to change the preview)
- `sitemap.xml` and `robots.txt` generated from the data files at build time
- JSON-LD structured data: Organization, WebSite, Service, FAQPage, BreadcrumbList, AboutPage and ContactPage
- Visible breadcrumbs, semantic HTML, a single `<h1>` per page and descriptive labels on illustrations
- Internal links between services, solutions, industries and portfolio items
- Custom SVG favicon (`app/icon.svg`) and logo (`public/logo.svg`)

After launch, submit `https://<your-site>/sitemap.xml` to [Google Search Console](https://search.google.com/search-console) and Bing Webmaster Tools (both free).

---

## 8. Project structure

```text
app/                    Pages (App Router)
  page.tsx              Home
  about/ services/ solutions/ industries/ technologies/ portfolio/ contact/
  privacy-policy/ terms/ not-found.tsx
  services/[slug]/      15 generated service pages
  solutions/[slug]/     15 generated solution pages
  portfolio/[slug]/     Demo project detail pages
  layout.tsx            Fonts, global metadata, header, footer, floating contact
  sitemap.ts robots.ts icon.svg globals.css
components/
  layout/               Header (mega-menus and mobile menu), Footer, FloatingContact
  sections/             Hero, illustrations, process, dashboards, CTA, …
  ui/                   Buttons, cards, headings, FAQ accordion, breadcrumbs, …
  forms/                EnquiryForm (WhatsApp / email, zero backend)
config/company.ts       ← all company details in one place
data/                   Site content (services, solutions, industries, …)
lib/                    SEO helpers, contact link builders, icon registry
public/                 logo.svg, og-image.png, icons/
```

---

## 9. Content principles

- All portfolio items are labelled as **demo projects**. Dashboard previews are labelled **illustrative, with sample data**.
- Business solutions are described as **customizable development solutions**, not ready-made products.
- The site contains no invented clients, testimonials, awards, statistics, employees or office addresses. Add real case studies and testimonials only once you have permission from the clients concerned.
- Technology names and logos belong to their respective owners and are shown only to identify the technologies used.

---

© Emergence IT Solutions. All rights reserved.
