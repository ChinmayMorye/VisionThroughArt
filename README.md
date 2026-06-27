# Drushti Morye — Portfolio Website

A production-ready portfolio website for **Drushti Morye**, Graphic Designer & Illustrator.

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion + GSAP |
| Smooth Scroll | Lenis |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| Email | Resend |
| Deployment | Vercel |

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout, fonts, SEO metadata
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── works/[slug]/       # Case study detail pages
│   └── api/contact/        # Contact form API endpoint
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── sections/           # Hero, About, Services, Works, Brands, Toolkit, WhyMe, CTA, Resume, Contact
│   ├── ui/                 # CustomCursor, ScrollProgress, MagneticButton, RippleButton, LoadingScreen, etc.
│   └── providers/          # SmoothScrollProvider (Lenis)
├── data/                   # All content data files
├── lib/                    # Utilities, animations, validations, rate-limit
├── types/                  # TypeScript interfaces
└── public/                 # Static assets, resume.pdf
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+
- npm

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/drushti-portfolio.git
cd drushti-portfolio
npm install
```

### 2. Configure Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# Get your API key at https://resend.com
RESEND_API_KEY=re_your_actual_key_here

# Email where contact form messages are delivered
CONTACT_EMAIL=your@email.com

NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

> **Note**: The app works without `RESEND_API_KEY` — form submissions are logged to console in development.

### 3. Add Your Resume

Place your resume PDF at:
```
public/resume.pdf
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Update Personal Info
- **Projects**: Edit `data/works.ts`
- **Services**: Edit `data/services.ts`
- **Brands**: Edit `data/brands.ts`
- **Tools**: Edit `data/toolkit.ts`
- **Nav Links**: Edit `data/nav.ts`

### Update Social Links
Search for `drushtimorye` across the codebase to update:
- Instagram, Behance, LinkedIn URLs
- WhatsApp number
- Email address

### Colors
Primary colors are defined in `tailwind.config.ts`:
```ts
coral: "#F26953"  // Primary CTA color
cyan:  "#0BBDC6"  // Accent / hover color
```

### Fonts
Fonts are loaded in `app/layout.tsx`:
- **Primary**: Quicksand
- **Secondary**: Raleway (headings)

## 📧 Email Setup (Resend)

1. Create account at [resend.com](https://resend.com)
2. Verify your domain
3. Create an API key
4. Add to `.env.local` as `RESEND_API_KEY`
5. Update `from` email in `app/api/contact/route.ts`

## 🚀 Deploy to Vercel

1. Push code to GitHub
2. Import repo in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard:
   - `RESEND_API_KEY`
   - `CONTACT_EMAIL`
   - `NEXT_PUBLIC_SITE_URL`
4. Deploy!

## ✅ Features

- ✅ Loading screen with animated brush stroke
- ✅ Custom cursor with follower ring
- ✅ Scroll progress indicator
- ✅ Sticky navbar (shrinks on scroll)
- ✅ Mobile full-screen menu
- ✅ Hero with animated SVG workspace illustration
- ✅ Smooth scroll (Lenis)
- ✅ Framer Motion page animations
- ✅ Animated blob backgrounds
- ✅ Infinite brand marquee (two directions)
- ✅ Portfolio grid with category filters
- ✅ Case study detail pages
- ✅ Glowing toolkit cards
- ✅ Working contact form with backend
- ✅ Rate limiting (5 req/min per IP)
- ✅ Honeypot spam protection
- ✅ Keyword spam filtering
- ✅ Resend email integration
- ✅ Resume PDF download
- ✅ SEO metadata (Open Graph, Twitter Card)
- ✅ Security headers
- ✅ Accessible (ARIA labels, focus states)
- ✅ Responsive design (mobile-first)
- ✅ TypeScript throughout

## 📄 License

MIT — Free to use with attribution.
