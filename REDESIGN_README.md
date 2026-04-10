# BlueRibbon — Premium Cinematic Luxury Gift Brand Website

A complete redesign of the BlueRibbon website into an **Awwwards-level cinematic brand experience** for a luxury custom gift brand based in Pakistan.

---

## ✨ What's Included

### Design System
- **Color Palette**: Soft lavender / royal purple + luxury pink highlights + silver/white accents + gold details
- **Typography**: Cormorant Garamond (display serif) + Jost (clean sans-serif) + Noto Nastaliq Urdu (Urdu support)
- **Dark theme**: Deep obsidian background (`#0D0816`) with glowing accents

### Animations (GSAP)
- ✅ Cinematic loading screen with ribbon reveal + progress counter
- ✅ Hero title entrance with per-word stagger animations
- ✅ GSAP ScrollTrigger on all sections
- ✅ Parallax on hero background, orbs, and story cards
- ✅ Custom cursor with ring + glow trail
- ✅ 3D card tilt on hover (gift cards + testimonials)
- ✅ Staggered grid reveals
- ✅ Counter animations (stats: 3K+, 50+, 100%)
- ✅ Scroll progress indicator
- ✅ Auto-scrolling marquee (CSS)
- ✅ Auto-scrolling occasions carousel (CSS)
- ✅ Smooth anchor scroll (GSAP ScrollTo)
- ✅ Gallery image zoom on hover
- ✅ Floating particle system in hero

### Sections
1. **Loader** — Cinematic intro with ribbon animation + percentage counter
2. **Navbar** — Sticky glass navbar with scroll behavior + language toggle + mobile menu
3. **Hero** — Full cinematic intro with animated title, floating orbs, particle system, parallax
4. **Marquee** — Infinite scrolling brand tagline strip
5. **Story / About** — Emotional brand narrative with stacked card visual + animated stats
6. **Handcrafted Collections** — 6 gift category cards with 3D hover tilt
7. **Gift by Occasion** — Auto-scrolling occasion carousel (Weddings, Eid, Birthdays, Valentine's, Graduation, Mother's Day)
8. **Gallery** — Asymmetric masonry gallery with hover overlays
9. **Customer Memories** — Premium testimonials with 3D hover tilt
10. **Contact / CTA** — WhatsApp + Instagram CTAs with cinematic background
11. **Footer** — Full footer with collections, occasions, social links

### Multi-Language Support
- 🌐 **English / Urdu toggle** in navbar
- Full RTL layout support when Urdu is selected
- Noto Nastaliq Urdu font for authentic Urdu typography
- All content translated: hero, sections, cards, testimonials, footer
- Language toggle switches instantly without page reload

---

## 🛠️ Tech Stack
- React + TypeScript
- Vite
- Tailwind CSS (v3)
- GSAP (ScrollTrigger, ScrollToPlugin) via CDN in HTML version
- Google Fonts: Cormorant Garamond, Jost, Noto Nastaliq Urdu

---

## 📂 Files

| File | Description |
|------|-------------|
| `index.html` | **Complete self-contained version** — fully working, open in any browser |
| `App.tsx` | React component version for the Vite/React repo |
| `App.css` | Global styles for the React version |

---

## 🚀 Quick Start (HTML Version)
Simply open `index.html` in any modern browser. No build step required.

## 🚀 React Version
Replace `src/App.tsx` and `src/App.css` in the repo with the provided files, then add GSAP to your dependencies:

```bash
npm install gsap
```

Add Google Fonts import to your `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@200;300;400;500&family=Noto+Nastaliq+Urdu:wght@400;500&display=swap" rel="stylesheet">
```

---

## 🎨 Design Decisions
- **Obsidian dark** base for cinematic depth and luxury feel
- **Lavender + pink** gradient palette for emotional warmth and femininity
- **Cormorant Garamond** for editorial luxury (used by Vogue, high-end fashion)
- **Glassmorphism** overlays on cards and navbar for modern depth
- **3D CSS transforms** + GSAP for premium interactive feel without performance hit
- **Floating glow orbs** with CSS animation for ambient depth
- **Asymmetric gallery grid** for editorial, non-template feel
- **Urdu Nastaliq** for authentic Pakistani cultural identity

---

*Built with love for BlueRibbon — where every gift is a love letter.*
