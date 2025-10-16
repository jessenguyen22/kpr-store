# 🎱 Kyperus Billiards Store

Premium Shopify theme for Kyperus - Chuyên cung cấp gậy billiards cao cấp.

Built with modern tools: **Vite** ⚡ + **GSAP** 🎨 + **Lenis** 🌊 + **Preact** ⚛️

---

## 🚀 Quick Start

```bash
# Terminal 1 - Vite dev server
npm run dev

# Terminal 2 - Shopify preview
shopify theme dev
```

**→ Read full guide:** [`WORKFLOW.md`](WORKFLOW.md)

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| **[WORKFLOW.md](WORKFLOW.md)** | 🔄 **START HERE** - Complete workflow guide |
| [QUICK_START.md](QUICK_START.md) | ⚡ Quick reference & commands |
| [FINAL_SUMMARY.md](FINAL_SUMMARY.md) | 🎯 Setup summary & overview |
| [VITE_SETUP.md](VITE_SETUP.md) | 🔧 Technical setup details |
| [ROADMAP.md](ROADMAP.md) | 🗺️ Future plans & ideas |
| [.templates/README.md](.templates/README.md) | 📋 Section templates guide |

---

## 🎨 Features

### ✅ Implemented
- **Lenis Smooth Scroll** - Áp dụng toàn theme
- **Vite Integration** - HMR, code splitting, fast builds
- **Preact Components** - Reactive UI with JSX
- **GSAP Animations** - Professional animations & ScrollTrigger
- **Demo Section** - Billiards Showcase với full animations
- **Section Templates** - Quick scaffolding

### 🔮 Coming Soon
- Three.js 3D product viewer
- WebGL effects
- Advanced page transitions
- Component library
- More demo sections

See full roadmap: [ROADMAP.md](ROADMAP.md)

---

## 📁 Project Structure

```
kpr-store/
├── frontend/              # Source code (Vite)
│   ├── entrypoints/      # Entry points (auto-detected)
│   ├── components/       # Preact components
│   ├── utils/            # Utilities
│   └── styles/           # Additional styles
├── sections/             # Shopify sections
├── snippets/             # Shopify snippets
├── assets/               # Built assets (generated)
├── .templates/           # Quick start templates
└── vite.config.js        # Vite configuration
```

---

## 🛠️ Tech Stack

- **[Vite](https://vitejs.dev/)** - Lightning-fast build tool
- **[vite-plugin-shopify](https://shopify-vite.barrelny.com/)** - Shopify integration
- **[GSAP](https://gsap.com/)** - Professional animation library
- **[Lenis](https://lenis.darkroom.engineering/)** - Smooth scroll
- **[Preact](https://preactjs.com/)** - Lightweight React alternative
- **[Sass](https://sass-lang.com/)** - CSS preprocessing

---

## 📦 Commands

```bash
# Development
npm run dev              # Start Vite dev server
shopify theme dev        # Start Shopify preview

# Build
npm run build            # Build for production
npm run preview          # Preview production build

# Deployment
shopify theme push       # Push to Shopify
```

---

## 🎯 Creating New Sections

### Using Templates (Recommended)

```bash
# Simple section
cp .templates/simple-section-entry.js frontend/entrypoints/my-section.js
cp .templates/simple-section-styles.scss frontend/entrypoints/my-section.scss
cp .templates/simple-section.liquid sections/my-section.liquid

# Preact section
cp .templates/preact-component.jsx frontend/components/MyComponent.jsx
cp .templates/preact-section-entry.js frontend/entrypoints/my-section.js
```

**→ Full guide:** [.templates/README.md](.templates/README.md)

---

## 🧪 Demo Section: Billiards Showcase

Test section showcasing:
- ✅ Preact component
- ✅ GSAP ScrollTrigger animations
- ✅ Hover effects
- ✅ Parallax background
- ✅ Responsive grid

**Add in Theme Editor:** "Billiards Showcase"

---

## 🐛 Troubleshooting

### Assets not loading?
```bash
# Make sure Vite is running
npm run dev

# Or build for production
npm run build
```

### HMR not working?
```bash
# Restart Vite
Ctrl+C
npm run dev
```

**→ More help:** [VITE_SETUP.md](VITE_SETUP.md#troubleshooting)

---

## 📞 Resources

- [Shopify Theme Documentation](https://shopify.dev/themes)
- [Vite Documentation](https://vitejs.dev/)
- [GSAP Documentation](https://gsap.com/docs/v3/)
- [Preact Documentation](https://preactjs.com/)

---

## 📄 License

Based on Shopify's Dawn theme (MIT License).  
Custom code © 2025 Kyperus

---

**Built with ❤️ for Kyperus Billiards**

🎱 **Ready to create award-winning animations!** ✨
