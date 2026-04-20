# websitedeveloper.ke — React Portfolio

A modern, dark-themed developer portfolio built with **React + Tailwind CSS**.

---

## 📁 File Structure

```
src/
├── App.jsx                   ← Root component (assembles all sections)
├── main.jsx                  ← Entry point
├── index.css                 ← Global styles, Tailwind directives, custom utilities
│
├── hooks/
│   ├── useCursor.js          ← Custom animated cursor with lag ring
│   └── useReveal.js          ← Scroll-triggered IntersectionObserver reveals
│
└── components/
    ├── Navbar.jsx            ← Sticky nav with scroll blur + CTA
    ├── Hero.jsx              ← Animated headline, code card, stats
    ├── About.jsx             ← Bio, avatar frame, skills grid
    ├── Services.jsx          ← 6 service cards in a bordered grid
    ├── Work.jsx              ← 5 project list items with hover color accents
    ├── Testimonials.jsx      ← 4 client review cards with per-client colors
    ├── Contact.jsx           ← Big CTA, contact links, spinning ring decorations
    └── Footer.jsx            ← Logo, nav, copyright

tailwind.config.js            ← Custom colors, fonts, animations
```

---

## 🚀 Setup

### 1. Install dependencies

```bash
npm install
```

Make sure you have Tailwind CSS set up. If not:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 2. Replace `tailwind.config.js`

Paste the provided `tailwind.config.js` — it adds:
- Custom colors: `bg`, `surface`, `border`, `accent`, `muted`, `light`
- Custom fonts: `font-display` (Syne) and `font-mono` (DM Mono)
- Custom animations: `fade-up`, `blink`, `glow-pulse`, `scroll-line`, `spin-slow`

### 3. Paste files into your project

Copy all files from `src/` into your project's `src/` directory.

### 4. Run

```bash
npm run dev
```

---

## 🎨 Customization

### Colors
Edit `tailwind.config.js` → `theme.extend.colors`:
- `accent` — the lime-yellow highlight color (`#d4f53c`)
- `bg` — page background (`#080808`)
- `surface` — card backgrounds (`#111111`)

### Content
Each component has its data defined as a constant array at the top of the file — easy to swap:
- `Hero.jsx` → stats, code card lines
- `About.jsx` → bio text, skills array
- `Services.jsx` → services array
- `Work.jsx` → projects array
- `Testimonials.jsx` → testimonials array
- `Contact.jsx` → contact links array

### Fonts
Google Fonts are imported in `index.css`. To change:
1. Replace the `@import` URL with your chosen fonts
2. Update `fontFamily` in `tailwind.config.js`

### Avatar / Photo
In `About.jsx`, find the `about-image-frame` div and replace the initials placeholder with:
```jsx
<img src="/your-photo.jpg" alt="Profile" className="w-full h-full object-cover" />
```

---

## 📦 Dependencies

| Package | Purpose |
|---|---|
| react | UI framework |
| react-dom | DOM rendering |
| tailwindcss | Utility CSS |
| postcss | CSS processing |
| autoprefixer | Browser prefixes |

No animation libraries needed — all motion is CSS + React state.

---

## 🇰🇪 Built for Nairobi, deployed worldwide.