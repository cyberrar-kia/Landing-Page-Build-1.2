# 🚀 TikTok Ads Mastery Course Website

A premium, high-converting course landing page built with **Next.js 14**, **Tailwind CSS**, and **Paystack** payment integration.

---

## 📁 Folder Structure

```
tiktok-ads-course/
├── app/
│   ├── globals.css          ← Global styles, fonts, animations
│   ├── layout.js            ← Root layout + SEO meta tags
│   ├── page.js              ← Main landing page (all sections)
│   └── success/
│       └── page.js          ← Payment success page
├── components/
│   ├── Navbar.jsx           ← Fixed top navigation
│   ├── Hero.jsx             ← Hero section with headline + CTA
│   ├── Marquee.jsx          ← Scrolling social proof ticker
│   ├── Benefits.jsx         ← 6 course benefits cards
│   ├── Curriculum.jsx       ← 9-module accordion curriculum
│   ├── WhyCourse.jsx        ← Why TikTok Ads / Why Now
│   ├── Testimonials.jsx     ← 6 student testimonial cards
│   ├── Pricing.jsx          ← Pricing card with feature list
│   ├── EnrollModal.jsx      ← Name/email form before payment
│   └── Footer.jsx           ← Footer with links and contacts
├── lib/
│   └── paystack.js          ← Paystack integration utility
├── public/                  ← Static assets (add images here)
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── next.config.js
```

---

## ⚙️ Setup Instructions

### 1. Install Dependencies
```bash
cd tiktok-ads-course
npm install
```

### 2. Configure Your Details

**A. Paystack Key** → `lib/paystack.js`
```js
export const PAYSTACK_PUBLIC_KEY = 'pk_live_XXXX' // ← your real key
export const COURSE_PRICE_KOBO = 25000 * 100       // ← price in kobo
```

**B. WhatsApp Number** → Update in these files:
- `components/Navbar.jsx`     → `WHATSAPP_NUMBER`
- `components/Pricing.jsx`    → `WHATSAPP_NUMBER`
- `components/Footer.jsx`     → `WHATSAPP_NUMBER`
- `app/success/page.js`       → `WHATSAPP_NUMBER`

Format: `234XXXXXXXXXX` (country code + number, no +, no spaces)

**C. Instagram Link** → Same files as above → `INSTAGRAM_URL`

**D. Email** → `components/Footer.jsx` → `EMAIL`

**E. Course Price Display** → `components/Hero.jsx` and `components/Pricing.jsx`

### 3. Run Locally
```bash
npm run dev
```
Visit: http://localhost:3000

### 4. Build for Production
```bash
npm run build
npm start
```

---

## 🚀 Deploy to Vercel

### Option A: Via Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option B: Push to GitHub + Import on Vercel
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/tiktok-ads-course.git
git push -u origin main
```
Then go to https://vercel.com, import the repo, and deploy.

---

## 💳 Paystack Integration Notes

- Paystack public key starts with `pk_live_` (production) or `pk_test_` (testing)
- Get your key at: https://dashboard.paystack.com/#/settings/developer
- The Paystack inline script is loaded in `app/layout.js`
- Payment flow: User fills form → Paystack modal opens → On success → Redirect to `/success?ref=XXX&name=XXX`
- On the success page, user is directed to WhatsApp/Instagram DM to claim access

---

## 🎨 Customization

| What to change | File |
|---|---|
| Course price | `lib/paystack.js` + Hero + Pricing |
| Student count / stats | `components/Hero.jsx` — STATS array |
| Testimonials | `components/Testimonials.jsx` — TESTIMONIALS array |
| Course modules | `components/Curriculum.jsx` — MODULES array |
| Benefits | `components/Benefits.jsx` — BENEFITS array |
| Colors/theme | `app/globals.css` + `tailwind.config.js` |
| Fonts | `app/globals.css` — Google Fonts import |

---

## 🔑 Tech Stack

- **Next.js 14** — App Router
- **Tailwind CSS** — Styling
- **Lucide React** — Icons
- **Paystack Inline JS** — Payment
- **Google Fonts** (Syne + DM Sans) — Typography
- **Vercel** — Recommended hosting

---

Built with ❤️ for Elite Traffic Media
