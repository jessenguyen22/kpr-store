# 📋 Section Templates

Quick templates để tạo sections mới nhanh chóng.

## 🎯 Usage

### Simple Section (Vanilla JS)

1. Copy templates:
```bash
cp .templates/simple-section-entry.js frontend/entrypoints/my-section.js
cp .templates/simple-section-styles.scss frontend/entrypoints/my-section.scss
cp .templates/simple-section.liquid sections/my-section.liquid
```

2. Find & Replace:
- `SECTION_NAME` → `my-section`

3. Customize logic trong entry point và styles

### Preact Component Section

1. Copy templates:
```bash
cp .templates/preact-component.jsx frontend/components/MyComponent.jsx
cp .templates/preact-section-entry.js frontend/entrypoints/my-section.js
cp .templates/simple-section-styles.scss frontend/entrypoints/my-section.scss
cp .templates/simple-section.liquid sections/my-section.liquid
```

2. Find & Replace:
- `SECTION_NAME` → `my-section`
- `COMPONENT_NAME` → `MyComponent`

3. Update component logic và section liquid

## 📝 Template Files

| File | Purpose |
|------|---------|
| `simple-section-entry.js` | Vanilla JS entry point |
| `simple-section-styles.scss` | Base SCSS styles |
| `simple-section.liquid` | Shopify section schema |
| `preact-component.jsx` | Preact component với GSAP |
| `preact-section-entry.js` | Entry point cho Preact component |

## 🚀 Quick Commands

### Create Simple Section
```bash
# Replace MY_SECTION with your section name (e.g., hero-banner)
SECTION=hero-banner

cp .templates/simple-section-entry.js frontend/entrypoints/$SECTION.js
cp .templates/simple-section-styles.scss frontend/entrypoints/$SECTION.scss
cp .templates/simple-section.liquid sections/$SECTION.liquid

# Then find/replace SECTION_NAME with your section name
```

### Create Preact Section
```bash
# Replace with your names
SECTION=product-showcase
COMPONENT=ProductShowcase

cp .templates/preact-component.jsx frontend/components/$COMPONENT.jsx
cp .templates/preact-section-entry.js frontend/entrypoints/$SECTION.js
cp .templates/simple-section-styles.scss frontend/entrypoints/$SECTION.scss
cp .templates/simple-section.liquid sections/$SECTION.liquid

# Then find/replace SECTION_NAME and COMPONENT_NAME
```

## 💡 Tips

- **Simple Section**: Dùng cho sections đơn giản không cần state management
- **Preact Section**: Dùng khi cần reactive UI, complex interactions, hoặc GSAP animations

## 🎨 Customization

Sau khi copy, customize:

1. **Entry Point**: Logic initialization
2. **Styles**: Design và responsive
3. **Liquid Schema**: Shopify settings
4. **Component** (nếu Preact): JSX markup và animations

---

Happy coding! 🎱✨
