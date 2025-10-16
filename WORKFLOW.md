# 🔄 Kyperus Development Workflow

## 📋 Quick Reference

### Daily Tasks
```bash
# Start dev
npm run dev              # Terminal 1 - Vite (keep running)
shopify theme dev        # Terminal 2 - Shopify preview

# End of day - CRITICAL: 2 STEPS!
npm run build            # 1. Build assets
shopify theme push       # 2. Push to Shopify (REQUIRED!)
git add . && git commit -m "message" && git push  # 3. Save to Git (optional)
```

### ⚠️ QUAN TRỌNG: Git ≠ Shopify!
- **Git**: Lưu source code (backup, collaboration)
- **Shopify**: Live theme (customer thấy)
- **Git push KHÔNG tự động update Shopify!**
- **Phải chạy `shopify theme push` mỗi lần deploy!**

---

## 🆕 Tạo Section/Component Mới

> 💡 **Quick Tip**: Dùng templates có sẵn trong `.templates/` folder!  
> Xem [.templates/README.md](.templates/README.md) để biết cách dùng.

### Pattern 1: Simple Section (chỉ cần JS/CSS đơn giản)

#### Step 1: Tạo entry point
```js
// frontend/entrypoints/hero-banner.js
import './hero-banner.scss'

document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero-banner')
  if (hero) {
    // Your logic here
    console.log('Hero banner initialized')
  }
})
```

```scss
// frontend/entrypoints/hero-banner.scss
.hero-banner {
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a1a, #2d2d2d);
  
  &__title {
    font-size: clamp(2rem, 5vw, 4rem);
  }
}
```

#### Step 2: Tạo section
```liquid
<!-- sections/hero-banner.liquid -->
{% render 'vite-tag' with 'hero-banner.js' %}

<section class="hero-banner">
  <h1 class="hero-banner__title">{{ section.settings.title }}</h1>
</section>

{% schema %}
{
  "name": "Hero Banner",
  "settings": [
    {
      "type": "text",
      "id": "title",
      "label": "Title"
    }
  ],
  "presets": [{"name": "Hero Banner"}]
}
{% endschema %}
```

#### Step 3: Test
- Save files
- HMR tự động reload
- Add section trong Theme Editor

---

### Pattern 2: Advanced Section (Preact + GSAP)

#### Step 1: Tạo Preact component
```jsx
// frontend/components/ProductShowcase.jsx
import { h } from 'preact'
import { useEffect, useRef } from 'preact/hooks'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function ProductShowcase({ products }) {
  const containerRef = useRef(null)
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.product-card', {
        y: 100,
        opacity: 0,
        stagger: 0.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1
        }
      })
    }, containerRef)
    
    return () => ctx.revert()
  }, [])
  
  return (
    <div ref={containerRef} className="product-showcase">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <h3>{product.title}</h3>
          <p>{product.price}</p>
        </div>
      ))}
    </div>
  )
}
```

#### Step 2: Tạo entry point cho component
```js
// frontend/entrypoints/product-showcase.js
import { h, render } from 'preact'
import { ProductShowcase } from '@/components/ProductShowcase.jsx'
import './product-showcase.scss'

document.addEventListener('DOMContentLoaded', () => {
  const roots = document.querySelectorAll('.product-showcase-root')
  
  roots.forEach(root => {
    const productsData = root.dataset.products
    const products = productsData ? JSON.parse(productsData) : []
    
    render(<ProductShowcase products={products} />, root)
  })
})
```

```scss
// frontend/entrypoints/product-showcase.scss
.product-showcase {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  padding: 4rem 2rem;
}

.product-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
}
```

#### Step 3: Tạo section
```liquid
<!-- sections/product-showcase.liquid -->
{% render 'vite-tag' with 'product-showcase.js' %}

<section class="section-product-showcase">
  <div 
    class="product-showcase-root"
    data-products='{{ section.settings.collection.products | json }}'
  ></div>
</section>

{% schema %}
{
  "name": "Product Showcase",
  "settings": [
    {
      "type": "collection",
      "id": "collection",
      "label": "Collection"
    }
  ],
  "presets": [{"name": "Product Showcase"}]
}
{% endschema %}
```

---

## 🔄 Git Workflow

### Feature Branch Strategy

```bash
# Bắt đầu feature mới
git checkout -b feature/hero-section

# Develop với HMR (không cần commit liên tục)
npm run dev
# ... code code code ...

# Khi done feature
npm run build                    # Build assets
git add .
git commit -m "feat: add hero section with GSAP animations"
git push origin feature/hero-section

# Merge vào main
git checkout main
git merge feature/hero-section
git push origin main
```

### Commit Message Convention
```
feat: thêm feature mới
fix: sửa bug
style: thay đổi CSS/styling
refactor: refactor code
docs: update documentation
chore: build, dependencies
```

---

## 🚀 Deployment Workflow

### ⚠️ QUAN TRỌNG: GitHub Integration vs Vite Built Assets

**Shopify GitHub Integration** tự động sync:
- ✅ `.liquid` files
- ✅ `config/*.json`
- ✅ Static assets

**NHƯNG không sync Vite built assets vì:**
- Filenames có hash thay đổi mỗi build (`theme-ABC123.js`)
- `vite-tag.liquid` auto-generated, không phải source code
- GitHub có file cũ, Shopify cần file mới!

### Development → Staging → Production

#### 1. Development (Local)
```bash
npm run dev          # Dev server with HMR
shopify theme dev    # Preview locally
```

#### 2. Commit Source Code
```bash
# Git chỉ sync source files, KHÔNG sync built assets
git add frontend/ sections/ config/ locales/
git commit -m "Add new feature"
git push origin main
# → Shopify tự sync .liquid files qua GitHub Integration
```

#### 3. Build & Push Assets
```bash
# Build assets mới với hash mới
npm run build

# Push CHỈ built assets (vì Git không track chúng)
shopify theme push --theme=127968968784 --only=assets/ --only=snippets/vite-tag.liquid
```

#### 4. Production (Live Theme)
```bash
# Sau khi test OK
shopify theme push --theme="Live Theme" --only=assets/ --only=snippets/vite-tag.liquid
# Hoặc publish trong Shopify Admin
```

### 🎯 TL;DR Workflow:
1. **Code** → Git push (Shopify tự sync `.liquid`)
2. **Build** → Manual push assets (hash mới mỗi lần build)
3. **Test** → Refresh browser
4. **Repeat** ♻️

---

## 📁 File Organization Best Practices

### Frontend Structure
```
frontend/
├── entrypoints/              # Entry points (auto-detected by Vite)
│   ├── theme.js             # Global - loaded on every page
│   ├── theme.scss           # Global styles
│   ├── hero-banner.js       # Section-specific
│   ├── hero-banner.scss     # Section-specific
│   └── product-showcase.js  # Section-specific with Preact
│
├── components/              # Preact/React components
│   ├── ProductShowcase.jsx
│   ├── HeroSlider.jsx
│   └── shared/
│       ├── Button.jsx
│       └── Card.jsx
│
├── animations/              # GSAP animation configs
│   ├── fade-in.js
│   ├── parallax.js
│   └── scroll-animations.js
│
├── utils/                   # Utility functions
│   ├── lenis-init.js
│   ├── api.js
│   └── helpers.js
│
└── styles/                  # Shared styles
    ├── lenis.css
    ├── variables.scss
    └── mixins.scss
```

### When to use what?

| Need | Use | Example |
|------|-----|---------|
| Global JS/CSS | `theme.js/scss` | Lenis, navigation, cart |
| Section-specific | `[section].js/scss` | Hero banner, showcase |
| Reusable UI | `components/` | Buttons, cards, modals |
| Animations | `animations/` | GSAP configs |
| Helpers | `utils/` | API calls, formatters |

---

## 🎯 Performance Best Practices

### 1. Lazy Load Section Assets
```liquid
<!-- Only load JS when section exists -->
{% if section.type == 'product-showcase' %}
  {% render 'vite-tag' with 'product-showcase.js' %}
{% endif %}
```

### 2. Code Splitting (Vite tự động)
```js
// Vite sẽ tự động split thành chunks
import('gsap').then(({ gsap }) => {
  // GSAP code here
})
```

### 3. Optimize Images
```liquid
{{ product.featured_image | image_url: width: 800 }}
{{ product.featured_image | image_url: width: 800, format: 'webp' }}
```

---

## 🐛 Troubleshooting

### Assets không load
```bash
# 1. Check Vite đang chạy
npm run dev

# 2. Check vite-tag snippet exists
ls snippets/vite-tag.liquid

# 3. Rebuild
npm run build
```

### HMR không hoạt động
```bash
# Restart Vite
Ctrl+C
npm run dev
```

### Build errors
```bash
# Clear cache và reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📊 Workflow Checklist

### Mỗi ngày:
- [ ] `npm run dev` (Terminal 1)
- [ ] `shopify theme dev` (Terminal 2)
- [ ] Code với HMR
- [ ] Test trên `http://127.0.0.1:9292`

### Khi tạo section mới:
- [ ] Tạo entry point trong `frontend/entrypoints/`
- [ ] Tạo component trong `frontend/components/` (nếu dùng Preact)
- [ ] Tạo section trong `sections/`
- [ ] Add `{% render 'vite-tag' with 'entry-name.js' %}`
- [ ] Test HMR
- [ ] Test trong Theme Editor

### Trước khi commit:
- [ ] `npm run build`
- [ ] Test built assets
- [ ] Check console không có errors
- [ ] Check Lighthouse score (optional)
- [ ] Commit với message rõ ràng

### Trước khi deploy production:
- [ ] Test đầy đủ trên staging
- [ ] Cross-browser testing
- [ ] Mobile testing
- [ ] Performance check
- [ ] Backup theme hiện tại
- [ ] Deploy!

---

## 🎓 Learning Path

### Week 1-2: Basics
- [ ] Hiểu Vite workflow
- [ ] Practice tạo simple sections
- [ ] Master HMR
- [ ] Git workflow

### Week 3-4: Advanced
- [ ] Preact components
- [ ] GSAP animations
- [ ] ScrollTrigger
- [ ] Complex interactions

### Month 2+: Expert
- [ ] Three.js integration
- [ ] WebGL shaders
- [ ] Performance optimization
- [ ] Build component library

---

**Last Updated:** Setup completion
**Next Review:** After first production deploy
