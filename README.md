# Bidhu Handicraft — Website

React + Vite site for Bidhu Handicraft (glassware manufacturer, Firozabad).

## Local mein chalane ke liye

```bash
npm install
npm run dev
```

Browser mein `http://localhost:5173` khol lo.

## Production build

```bash
npm run build
```

Isse `dist/` folder banega — yahi folder deploy hota hai.

## Render par deploy (jaha aapki site pehle se hai)

1. Is poore folder ko apne GitHub repo mein push karo (jo repo `bidhuhandicrafts.onrender.com` se connected hai) — poora purana `src/` aur `public/` replace kar do.
2. Render dashboard mein apni service kholo → **Settings**:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
3. Save karke **Manual Deploy → Deploy latest commit** click karo.

## Aage kya karna hai (important)

- **Product photos:** Abhi har product card par ek simple line-art glass icon hai (asli photo nahi hai). Jaise hi aapke paas actual product photos hon, `src/components/ProductCard.jsx` mein `<GlassIcon .../>` ko `<img src="..." />` se replace kar dena — leads/conversion ke liye real photos bahut zaroori hain.
- **Google Search Console:** Site deploy hone ke baad `https://bidhuhandicrafts.onrender.com/sitemap.xml` ko Google Search Console mein submit karo, taaki Google jaldi crawl kare.
- **og-image.jpg:** `index.html` mein ek Open Graph image reference hai (`/og-image.jpg`) — jab WhatsApp/Facebook par link share karte ho tab ye image dikhti hai. `public/` folder mein ek `og-image.jpg` (1200x630px) daal dena.
- **Contact form:** Abhi form submit hone par email client khulta hai (mailto) — koi backend/server nahi hai. Agar aage chal ke proper form submission chahiye (bina email client khule), Google Forms ya Formspree jaisi free service add karayi ja sakti hai.
