# Smart Intelligent Solution — Corporate Website

Official corporate website for **Smart Intelligent Solution** (`Software Development & Digital Solutions Startup`), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React, and React Router DOM.

## Quick Setup & Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build locally
npm run preview
```

## Replacing Placeholders & Custom Assets

1. **Brand Logo Override (`/public/logo.png`)**
   - By default, `<Logo />` (`src/components/ui/Logo.tsx`) renders a crisp vector SVG of the geometric blue & silver hexagonal "S" mark and stacked wordmark.
   - To use a custom raster/PNG logo instead, place your file at `public/logo.png`.

2. **Hero 3D Visual Override (`/public/hero-3d.png`)**
   - By default, `HeroVisual3D` (`src/components/sections/HeroVisual3D.tsx`) renders a layered 3D SVG/CSS laptop with glowing code, circular pedestal, elliptical orbit ring, and 5 mouse-parallax glass tiles.
   - To use a pre-rendered 3D illustration instead, drop your image at `public/hero-3d.png`.

3. **Contact Details, Social Links & Form Endpoint (`src/config/site.ts` & `.env`)**
   - Update placeholder email, phone, address, business hours, and social URLs in `src/config/site.ts`.
   - Copy `.env.example` to `.env` and set `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-id` to receive contact and career form submissions directly. Without it, forms gracefully offer a pre-filled `mailto:` fallback.

4. **Sample Projects (`src/data/projects.ts`)**
   - Replace the 4 clearly marked `Sample Project` entries with real client case studies and add screenshot URLs (`imageUrl: '/projects/your-shot.png'`).

5. **Client Logos (`src/data/clients.ts`)**
   - Replace the `"Your Brand Here"` entries in `clientLogoSlots` with real partner names and `logoUrl` paths inside `public/clients/`.

6. **Services, Products, Insights & Careers**
   - All content lives in typed TypeScript files under `src/data/`:
     - `services.ts`
     - `products.ts`
     - `industries.ts`
     - `technology.ts`
     - `insights.ts`
     - `careers.ts`
