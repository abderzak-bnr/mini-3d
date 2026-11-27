# 🍽️ Mini 3D - Interactive 3D Restaurant Menu (قائمة طعام تفاعلية ثلاثية الأبعاد)

A mobile-first, luxury interactive 3D restaurant menu prototype built with **React**, **Tailwind CSS**, and Google's **`<model-viewer>`**. Supports full RTL (Arabic), 360° interactive touch rotation, studio lighting, live customization (sizes & dynamic prices in Algerian Dinars "دج"), 3D / List view toggle, AR (Augmented Reality) tabletop projection, and an interactive slide-up cart drawer.

---

## ✨ Features (المميزات)

- 📱 **Mobile-First RTL Design**: Optimized for mobile viewports (`100dvh`, `overscroll-behavior-y: none`, safe-area insets).
- 🎨 **Luxury Dark Aesthetic**: Warm obsidian black background (`#0c0b0a`) paired with gold accents (`#D4AF37`) and Cairo / Tajawal typography.
- 🔄 **3D Interactive Stage**: 360° touch rotation, auto-rotation with touch-dismiss hints, studio lighting & soft shadows, poster fallback, and loading progress.
- 👓 **Augmented Reality (AR)**: One-tap tabletop preview via WebXR / Scene Viewer (Android) and Quick Look (iOS).
- 🏷️ **Dynamic Customization**: Size selector with instant reactive price calculation in Algerian Dinars (`دج`).
- ⚡ **3D & List View Toggle**: Quick switch between immersive 3D inspection and rapid thumbnail browsing.
- 🛒 **Interactive Cart Drawer**: Slide-up sheet with quantity adjustment (+/-), item removal, and subtotal calculation (in-memory & localStorage).

---

## 🚀 Getting Started (التشغيل المحلي)

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Customizing 3D Models & Images (تخصيص النماذج والصور)

- **3D Models**: Place `.glb` files into `public/models/` (`burger.glb`, `pizza.glb`, `taco.glb`, `drink.glb`).
- **Posters**: Place preview images into `public/images/`.
- **Menu Data**: Update items and pricing in `src/App.jsx` or `src/data/menuData.js`.

---

## 📄 License
MIT
