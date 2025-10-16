# 🚀 Quick Start Guide - Kyperus Billiards

## Chạy project ngay lập tức

### 1️⃣ Start Development Server
```bash
npm run dev
```
✅ Vite sẽ chạy tại `http://localhost:5173`  
✅ Hot Module Replacement (HMR) enabled  
✅ `snippets/vite-tag.liquid` được tự động generate  

### 2️⃣ Preview trong Shopify (Optional)
Mở terminal thứ 2:
```bash
shopify theme dev
```
✅ Preview theme trên Shopify development store  
✅ Sync changes tự động  

---

## 📍 Test Demo Section

### Trong Theme Editor:
1. Mở Shopify Admin → Online Store → Themes
2. Click **Customize** 
3. Click **Add section** ở bất kỳ đâu
4. Tìm **"Billiards Showcase"**
5. Kéo thả section vào page

### Expected Result:
- ✅ Smooth scroll toàn trang (Lenis)
- ✅ Section với 3 product cards
- ✅ Scroll animations (GSAP ScrollTrigger)
- ✅ Hover effects trên cards
- ✅ Parallax background

### Trong Browser Console:
```
🎱 Kyperus Billiards Theme initialized
✨ Lenis smooth scroll initialized
🎱 Billiards Showcase component initialized
```

---

## 🎨 Customize Component

### Edit animations:
`frontend/components/BilliardsShowcase.jsx`

```jsx
// Change animation duration
gsap.from(titleRef.current, {
  y: 100,
  opacity: 0,
  duration: 2.0,  // ← Change this
  ease: 'power3.out',
})
```

### Edit styles:
`frontend/entrypoints/theme.scss`

```scss
:root {
  --color-accent: #d4af37; // ← Change brand color
}
```

### Edit Lenis config:
`frontend/utils/lenis-init.js`

```js
const lenis = new Lenis({
  duration: 1.5,  // ← Slower scroll
  smoothWheel: true,
})
```

---

## 📦 Add New Libraries

### Example: Three.js
```bash
npm install three @types/three
```

```js
// frontend/utils/three-scene.js
import * as THREE from 'three'

export function createScene() {
  const scene = new THREE.Scene()
  // ... your code
}
```

```js
// frontend/entrypoints/product-3d.js
import { createScene } from '@/utils/three-scene.js'
createScene()
```

---

## 🛠️ Common Commands

```bash
# Development
npm run dev              # Start Vite dev server
npm run build            # Build for production
npm run preview          # Preview production build

# Shopify CLI
shopify theme dev        # Run theme locally
shopify theme push       # Push to Shopify
shopify theme pull       # Pull from Shopify
```

---

## 📁 Where to put your code

| Type | Location | Example |
|------|----------|---------|
| Global JS | `frontend/entrypoints/theme.js` | Init functions |
| Global CSS | `frontend/entrypoints/theme.scss` | Base styles |
| Section JS | `frontend/entrypoints/[name].js` | Component init |
| Components | `frontend/components/[Name].jsx` | Preact components |
| Utilities | `frontend/utils/[name].js` | Helpers |
| Animations | `frontend/animations/[name].js` | GSAP configs |
| Styles | `frontend/styles/[name].css` | Additional CSS |

---

## 🎯 Tips

### Performance
- ✅ Components auto code-split
- ✅ Lazy load section-specific JS
- ✅ Use `npm run build` để minify

### Debugging
- ✅ Check browser console for init messages
- ✅ Use Vue DevTools (works with Preact)
- ✅ GSAP DevTools (purchase separately)

### VSCode
- ✅ Install "Shopify Liquid" extension
- ✅ Install "Prettier" for auto-format
- ✅ Install "ES7+ React/Redux/React-Native snippets"

---

## 🆘 Having Issues?

### Vite not starting?
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Assets not loading?
1. Check Vite dev server is running
2. Check `snippets/vite-tag.liquid` exists
3. Clear browser cache
4. Check `layout/theme.liquid` has `{% render 'vite-tag' %}`

### HMR not working?
1. Restart Vite: Ctrl+C → `npm run dev`
2. Hard refresh browser: Ctrl+Shift+R
3. Check browser console for errors

---

**Ready to build something amazing! 🎱✨**
