# 7xCRM - Life Insurance CRM Website

A high-conversion marketing website for 7xCRM, built with Next.js 14, TypeScript, Tailwind CSS, and next-intl for internationalization.

## ✨ Features

- **Modern Tech Stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Internationalization**: Full English and Vietnamese translations with next-intl
- **High-Performance**: Optimized for Lighthouse scores ≥ 90
- **Responsive Design**: Mobile-first approach with seamless tablet and desktop experiences
- **Accessibility**: Built with semantic HTML and ARIA labels
- **SEO Optimized**: Proper metadata, structured content, and semantic markup

## 🏗️ Project Structure

```
7xcrm/
├── app/
│   ├── [locale]/           # Internationalized routes
│   │   ├── layout.tsx      # Root layout with i18n provider
│   │   └── page.tsx        # Home page
│   ├── globals.css         # Global styles
│   └── layout.tsx          # Base layout
├── components/             # Reusable React components
│   ├── Hero.tsx            # Hero section with CTAs
│   ├── ProblemSolution.tsx # Challenge vs Solution section
│   ├── FeatureCard.tsx     # Individual feature card
│   ├── FeatureGrid.tsx     # 6-card feature grid
│   ├── Outcomes.tsx        # 3-column outcomes section
│   ├── TestimonialCarousel.tsx # Testimonial carousel
│   ├── LogoCloud.tsx       # Partner/carrier logos
│   ├── Integrations.tsx    # Integration preview
│   ├── Security.tsx        # Security & compliance
│   └── CTAStrip.tsx        # Final CTA section
├── messages/               # Translation files
│   ├── en.json             # English translations
│   └── vi.json             # Vietnamese translations
├── i18n/
│   └── request.ts          # i18n configuration
└── middleware.ts           # Locale detection middleware
```

## 🎨 Home Page Sections

1. **Hero Section**
   - Compelling headline and subtitle
   - Dual CTAs (Book a Demo + See Pricing)
   - Trust badges (1,000+ agents, SOC 2, 99.9% uptime)
   - Hero image placeholder

2. **Problem-Solution Section**
   - Side-by-side comparison
   - 3 pain points vs 3 solutions
   - Visual distinction with colors

3. **Feature Grid**
   - 6 feature cards with icons
   - Hover effects and animations
   - Links to feature detail pages
   - Marketing CRM, Chat Inbox, Ads Manager, Marketing Assistant, Workflows, Analytics

4. **Outcomes Section**
   - 3 value propositions
   - Increase Revenue, Reduce Busywork, Focus on Expertise
   - Icon-driven design

5. **Social Proof**
   - Interactive testimonial carousel
   - 3 customer testimonials
   - Navigation controls

6. **Logo Cloud**
   - Major insurance carrier logos
   - Trust building

7. **Integrations Preview**
   - Grid of popular integrations
   - "Coming Soon" badges

8. **Security & Compliance**
   - Trust indicators (SOC 2, GDPR, encryption, backups)
   - Safe language disclaimer

9. **Final CTA Strip**
   - Conversion-focused call-to-action
   - No credit card required messaging

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

### Development

The development server runs at [http://localhost:3000](http://localhost:3000)

- English version: `http://localhost:3000/en`
- Vietnamese version: `http://localhost:3000/vi`

## 🌍 Internationalization

The site supports English (en) and Vietnamese (vi) with complete translations for all content.

To add or modify translations, edit:
- `messages/en.json` for English
- `messages/vi.json` for Vietnamese

The locale is automatically detected from the URL path. The middleware handles locale routing.

## 📱 Responsive Design

All sections are built mobile-first with responsive breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🎯 Performance

The site is optimized for:
- **Lighthouse Performance**: ≥ 90
- **First Contentful Paint**: Optimized with SSR
- **Largest Contentful Paint**: Image optimization
- **Cumulative Layout Shift**: Stable layouts
- **Time to Interactive**: Code splitting and lazy loading

## 🔗 Links

Feature detail pages are linked but not yet implemented. Current placeholder routes:
- `/features/marketing-crm`
- `/features/chat-inbox`
- `/features/ads-manager`
- `/features/marketing-assistant`
- `/features/workflows`
- `/features/analytics`

## 🎨 Design System

### Colors
- Primary: Blue shades (50-900)
- Success: Green for positive indicators
- Error: Red for problems/challenges
- Neutral: Gray scale

### Typography
- Font: System font stack for optimal performance
- Headings: Bold, tracking-tight
- Body: Regular weight, optimized line height

### Spacing
- Sections: `py-16 lg:py-24`
- Consistent gutters and padding
- Responsive gap utilities

### Components
- Rounded corners: `rounded-lg` to `rounded-2xl`
- Shadows: Subtle to prominent based on hierarchy
- Hover effects: Scale, translate, color transitions
- Focus states: Ring utilities for accessibility

## 📦 Dependencies

### Core
- **next**: 14.2.5 - React framework
- **react**: 18.3.1 - UI library
- **react-dom**: 18.3.1 - React DOM rendering

### Internationalization
- **next-intl**: 3.17.0 - i18n for Next.js

### Styling
- **tailwindcss**: 3.4.7 - Utility-first CSS
- **autoprefixer**: 10.4.19 - PostCSS plugin
- **postcss**: 8.4.40 - CSS transformer

### Icons & Animations
- **lucide-react**: 0.427.0 - Icon library
- **framer-motion**: 11.3.24 - Animation library (optional)

### Development
- **typescript**: 5+ - Type safety
- **eslint**: 8+ - Code linting
- **eslint-config-next**: 14.2.5 - Next.js ESLint config

## 📄 License

This project is part of the 7xCRM feature website.

## 🤝 Contributing

For feature requests or improvements, please create an issue or submit a pull request.

---

Built with ❤️ for life insurance professionals
