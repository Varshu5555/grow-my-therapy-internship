# Dr. Maya Reynolds Therapy Website

Internship project for Grow My Therapy, building a production-ready therapy website using Next.js, TypeScript, and Tailwind CSS.

## Project Overview

This project demonstrates:

- **Part 1**: Pixel-accurate UI cloning of the Lilac Squarespace template
- **Part 2**: Complete redesign with custom theme, SEO-optimized copy based on Dr. Maya Reynolds' profile, and professional color palette
- **Part 3**: Custom "Our Office" section showcasing in-person and telehealth services

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Inter + Source Serif 4** (Google Fonts)
- **ESLint** for code quality

## Design System

### Color Palette

- **Primary**: `#1f3a2e` (Deep evergreen — calm, grounded)
- **Secondary**: `#ede6da` (Warm sand — soft backgrounds)
- **Accent**: `#c27b63` (Muted clay — gentle contrast)
- **Background**: `#f9f6f1` (Off-white)
- **Text**: `#2f3b2f` (Dark green)
- **Text Muted**: `#6b6156` (Warm gray)

### Typography

- **Headings**: Source Serif 4 (serif)
- **Body**: Inter (sans-serif)

## Getting Started

First, install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Build for Production

```bash
npm run build
npm start
```

## Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout with header/footer
│   ├── page.tsx         # Homepage with all sections
│   └── globals.css      # Global styles + Tailwind imports
├── styles/
│   └── theme.css        # Design tokens (colors, fonts, spacing)
└── components/          # (Future: reusable components)
```

## Key Sections

1. **Hero** — "You don't have to face this alone"
2. **Intro** — Anxiety, trauma, and burnout focus
3. **Specialties** — Anxiety & Panic, Trauma & EMDR, Burnout & Stress
4. **Support** — "You're not alone in what you're feeling"
5. **About** — Dr. Maya Reynolds introduction
6. **Our Office** (Custom Section) — In-person Santa Monica office + telehealth
7. **FAQs** — Common questions
8. **Professional Background** — Education, Licensure, Approach
9. **CTA** — Schedule consultation

## SEO Optimization

All copy is optimized for:

- **Location**: Santa Monica, California
- **Specialties**: Anxiety therapy, trauma therapy, EMDR, burnout counseling
- **Target Audience**: High-achieving adults in Los Angeles County

## Notes

- Layout preserves the Lilac template structure while redesigning colors, fonts, and copy
- All content is derived from Dr. Maya Reynolds' fictional profile
- Responsive design (mobile-first approach)
- Image placeholders use background colors matching the design system
