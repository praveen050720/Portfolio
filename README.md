# Praveen — Portfolio Website

A professional, dark-themed portfolio built with **React + Vite**.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open browser
http://localhost:5173
```

## 📦 Build for Production

```bash
npm run build
# Output is in /dist — deploy to Vercel, Netlify, or GitHub Pages
```

## 📁 Project Structure

```
praveen-portfolio/
├── index.html
├── vite.config.js
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx              ← Entry point
    ├── App.jsx               ← Root component
    ├── styles/
    │   └── global.css        ← CSS variables & resets
    ├── data/
    │   └── constants.js      ← All portfolio content (edit here!)
    ├── hooks/
    │   └── useIntersect.js   ← Scroll-reveal hook
    ├── components/
    │   ├── AnimatedSection.jsx / .module.css
    │   ├── Cursor.jsx / .module.css
    │   ├── Navbar.jsx / .module.css
    │   └── Footer.jsx / .module.css
    └── sections/
        ├── Hero.jsx / .module.css
        ├── About.jsx / .module.css
        ├── Skills.jsx / .module.css
        ├── Projects.jsx / .module.css
        └── Contact.jsx / .module.css
```

## ✏️ Customisation

All personal content lives in **`src/data/constants.js`**:

| Variable       | What to change                        |
|----------------|---------------------------------------|
| `SKILLS`       | Your skills & proficiency levels      |
| `PROJECTS`     | Project titles, descriptions, links   |
| `CONTACT_INFO` | Email, phone, location, LinkedIn      |
| `STATS`        | Years of experience, project count    |
| `SOCIALS`      | Social media links                    |

## 🎨 Design Tokens

All colours live in `src/styles/global.css` as CSS variables:

```css
--accent:  #00f5c4;   /* cyan highlight */
--bg:      #050810;   /* dark background */
--purple:  #6366f1;   /* secondary accent */
```

## 🛠 Tech Stack

- React 18
- Vite 5
- CSS Modules
- Google Fonts — Syne + DM Sans
- IntersectionObserver (scroll animations)
