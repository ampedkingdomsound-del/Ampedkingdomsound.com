# Amped Kingdom Sound Website

A professional website for Amped Kingdom Sound representing both nonprofit ministry and for-profit creative services.

## Features

- Dual-Entity Structure: Clear separation between nonprofit ministry (Amped Kingdom Sound Ministries, Inc.) and for-profit services (Amped Kingdom Sound Creative, LLC)
- Responsive Design: Mobile-first design that works on all devices
- Dark Theme: Professional dark theme with amber/gold accents
- Multiple Sections:
  - Home page with overview
  - Ministry section with programs and impact
  - Creative services with portfolio
  - Donation portal
  - Contact page

## Tech Stack

- React 19
- TypeScript
- Tailwind CSS 4
- Vite
- React Router

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
npm install
```

### Start development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Project Structure

src/
├── components/
│   ├── Navigation.tsx
│   └── Footer.tsx
├── pages/
│   ├── Home.tsx
│   ├── MinistryOverview.tsx
│   ├── CreativeServices.tsx
│   ├── Donate.tsx
│   └── Contact.tsx
├── App.tsx
├── main.tsx
└── index.css

## Pages

- Home: Overview of both entities with key features and call-to-action sections.
- Ministry: Information about Amped Kingdom Sound Ministries, Inc., including mission, vision, programs, and financial transparency.
- Services: Details about Amped Kingdom Sound Creative, LLC services including DJ, event production, design, and media services.
- Donate: Donation portal for supporting the nonprofit ministry with flexible giving options.
- Contact: Contact form and information for inquiries about ministry or services.

## Customization

### Colors

Edit the CSS variables in `src/index.css`:

- `--primary`: Main brand color (amber/gold)
- `--accent`: Secondary accent color
- `--background`: Dark background
- `--card`: Card background color

### Content

Update content in each page component:

- `src/pages/Home.tsx`
- `src/pages/MinistryOverview.tsx`
- `src/pages/CreativeServices.tsx`
- `src/pages/Donate.tsx`
- `src/pages/Contact.tsx`

### Contact Information

Update contact details in `src/components/Footer.tsx` and `src/pages/Contact.tsx`.

## Deployment

Build for Production:

```bash
npm run build
```

The dist folder is ready to be deployed to any static hosting service.

### Deployment Options

- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any static hosting provider

## License

© 2026 Amped Kingdom Sound. All rights reserved.

## Support

For questions or support, contact: info@ampedkingdom.com