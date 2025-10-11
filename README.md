# AI Automation Circle

A modern Next.js 14 website for the AI Automation Circle community - featuring live streams, tutorials, and hands-on learning for automation and AI tools.

![AI Automation Circle](public/hero-banner.png)

## 🚀 Features

- **Next.js 14** with App Router and TypeScript
- **TailwindCSS** with custom dark theme and neon accents
- **shadcn/ui** components for beautiful, accessible UI
- **Framer Motion** animations with reduced motion support
- **SEO optimized** with Next.js metadata API and next-seo
- **Responsive design** that works on all devices
- **Accessibility first** with ARIA labels and semantic HTML

## 📋 Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site.

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking
- `npm run check` - Run both lint and typecheck

## 🎨 Customization

### Replace Images

Drop your images into the `/public` folder:

1. **hero-banner.png** (1920×1080 recommended) - Main hero background
2. **hero-video-poster.png** (1920×1080 recommended) - Video poster frame
3. **tuesday-make-n8n.png** (1920×1080 recommended) - Tuesday session image
4. **thursday-vibecoding.png** (1920×1080 recommended) - Thursday session image

### Replace Video

Replace the placeholder video file:

- `/public/videos/hero.mp4` - Your promo/timelapse video (16:9 aspect ratio recommended)

### Edit Session Times & Content

Edit `/lib/data.ts` to customize:

- Session times and days
- Instructor information
- Member count and stats
- Social media links
- Tools list

Example:

```typescript
export const site = {
  memberCount: 2000,
  streamDays: ['Tuesday', 'Thursday'],
  streamTime: '7:00–8:30 PM UK',
};
```

### Update SEO Metadata

Edit `/lib/seo.ts` to customize:

- Site title and description
- Open Graph tags
- Twitter card metadata
- Keywords

### Customize Theme Colors

Edit `/app/globals.css` to modify:

- Background colors
- Accent gradients (rose → fuchsia → sky)
- Border styles
- Typography

## 🎭 Components

All components are located in `/app/components/`:

- **Header.tsx** - Sticky navigation header
- **Footer.tsx** - Site footer with links
- **Hero.tsx** - Main hero section with CTA
- **VideoHero.tsx** - Video showcase section
- **SessionCard.tsx** - Reusable session card
- **Schedule.tsx** - Weekly sessions schedule
- **StatsStrip.tsx** - Animated statistics
- **Instructors.tsx** - Instructor profiles
- **Newsletter.tsx** - Email subscription form

### UI Components

shadcn/ui components are in `/components/ui/`:

- Button
- Card
- Input
- Badge

## 🔌 Newsletter Integration

The newsletter form posts to `/app/api/subscribe/route.ts`. To integrate with your email service:

1. Open `/app/api/subscribe/route.ts`
2. Add your email service provider SDK (ConvertKit, Mailchimp, etc.)
3. Replace the TODO comment with your integration code

Example for ConvertKit:

```typescript
// Add to your API route
const response = await fetch('https://api.convertkit.com/v3/forms/{form_id}/subscribe', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    api_key: process.env.CONVERTKIT_API_KEY,
    email,
  }),
});
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

Build the project:

```bash
npm run build
```

The output will be in `.next/` directory. You can deploy to:

- **Netlify** - Use the Next.js plugin
- **Railway** - Direct deployment
- **AWS/GCP/Azure** - Container deployment
- **Any Node.js host** - Run `npm start` after build

## 📱 Social Links

Update your social media links in `/lib/data.ts`:

```typescript
export const links = {
  skool: 'https://skool.com/ai-automation-circle',
  youtube: 'https://youtube.com/@aiautomationcircle',
  twitter: 'https://twitter.com/aiautocircle',
};
```

## ♿ Accessibility

This site follows WCAG 2.1 AA guidelines:

- Semantic HTML landmarks
- ARIA labels on interactive elements
- Visible focus states
- Respects `prefers-reduced-motion`
- Alt text on all images
- Keyboard navigation support

Target Lighthouse scores:
- Accessibility: > 95
- Performance: > 90
- Best Practices: 100
- SEO: 100

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS v4
- **UI Components**: shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Fonts**: Inter (body) + Space Grotesk (headings)

## 📝 License

© 2025 AI Automation Circle. All rights reserved.

## 🤝 Contributing

This is a private community site. For questions or issues, reach out to the community admins.

---

**Live Streams**: Tuesdays & Thursdays, 7:00–8:30 PM UK

**Join us**: [AI Automation Circle on Skool](https://skool.com/ai-automation-circle)
