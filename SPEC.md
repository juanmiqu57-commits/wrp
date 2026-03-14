# SPEC.md - SolarVista - Página Web Fotovoltaica

## 1. Project Overview

- **Project Name**: SolarVista
- **Type**: Single-page website with scroll navigation
- **Core Functionality**: Corporate website for a photovoltaic solutions company with 20 sections, 6-language support, and interactive elements
- **Target Users**: Potential clients seeking solar energy solutions

## 2. UI/UX Specification

### Color Palette
- **Primary Black**: `#0a0a0a`
- **Secondary Gray**: `#1a1a1a`, `#2a2a2a`, `#3a3a3a`, `#4a4a4a`, `#6a6a6a`, `#8a8a8a`
- **Cyan**: `#00d4ff`
- **Turquoise**: `#40e0d0`
- **Teal/Azul Verdoso-Cerceta**: `#008080`
- **Aquamarine/Azul Aguamarina**: `#7fffd4`
- **White**: `#ffffff`
- **Yellow/Amarillo**: `#ffd700`

### Typography
- **Headings**: "Outfit", sans-serif (Google Fonts)
- **Body**: "DM Sans", sans-serif (Google Fonts)
- **Accents/Labels**: "JetBrains Mono", monospace

### Layout Structure
- **Header**: Fixed top, logo left, language selector right
- **Navigation Sidebar**: Fixed left, 20 icons with tooltips
- **Main Content**: Scrollable sections with unique IDs
- **Hero Section**: Split layout - left text/carousel, right 9 cards
- **Footer**: 5 columns

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 3. Component Specifications

### Language Selector (Top Right)
- Dropdown with flags: EN, DE, ES, FR, RO, CZ
- Languages: English, German, Spanish, French, Romanian, Czech
- Position: Fixed top-right

### Navigation Icons (Left Sidebar)
- 20 icons in vertical stack
- Each icon shows name on hover (tooltip)
- Home icon scrolls to hero
- Other icons scroll to respective sections

### Hero Section
- **Left Side**:
  - Text carousel with fade-in/fade-out (3 slides)
  - 8 feature icons below text (clickable popups)
  - Company profile box with description
  - Two buttons: "Más Información" / "Contáctanos"
  
- **Right Side**:
  - 9 info cards with icons and descriptions
  - Click opens centered popup with blurred backdrop

### Section 2: Sobre Nosotros (About Us)
- 10 tabs with icons, text, descriptions
- Topics: soluciones, mantenimiento, reparaciones, análisis, montajes

### Section 3: Video Player
- Video player with controls
- 6 video descriptions with icons
- Info cards below with icons and lists

### Section 4: Características
- Center image: solar panel
- 10 features with icons on right
- 10 features with icons on left

### Section 5: Servicios
- 20 service cards with icons and descriptions

### Section 6: Ofertas
- 20 offer cards with specs, performance, capacity

### Section 7: Beneficios
- Grid layout with 10 benefit icons and data

### Section 8: Proyectos
- 8 tabs with project data, icons, descriptions

### Section 9: Planificación
- 10 phases with icons, data, diagrams, text

### Section 10: Soluciones
- 10 solution cards

### Section 11: Consultas y Asesorías
- 10 advisory cards

### Section 12: Finanzas
- 10 flip capsules with financial info

### Section 13: Recursos
- Document manager system with categories:
  - Documents, guides, catalogs, tutorials
  - Seminars, webinars, datasheets
  - Events, news, forum
  - Job offers, legal info

### Section 14: FAQ
- 2-column accordion (5 questions each)
- Icons, text, descriptions

### Section 15: Marcas
- 4-column grid of brands

### Section 16: Recursos Humanos
- 8 tabs with team info, hierarchy

### Section 17: Departamentos
- Department cards

### Section 18: Testimonios
- 10 flip cards with 5-star reviews

### Section 19: Footer
- Column 1: Logo + 6 social icons
- Column 2: Company description
- Column 3: Support links
- Column 4: News links
- Column 5: Contact info + weekly schedule

### Section 20: Legal
- Design copyright, data protection

## 4. Animations & Effects

- **Carousel**: Fade-in/fade-out every 4 seconds
- **Popups**: Blur backdrop (backdrop-filter: blur(10px))
- **Hover Effects**: Scale, color transitions
- **Flip Cards**: CSS 3D transform
- **Accordion**: Smooth expand/collapse
- **Tooltips**: Fade in on hover

## 5. Acceptance Criteria

1. ✅ Page loads in all 6 languages
2. ✅ All 20 navigation icons work
3. ✅ Hero carousel auto-rotates
4. ✅ Popup modals open/close correctly
5. ✅ Flip cards rotate on click/hover
6. ✅ FAQ accordion expands/collapses
7. ✅ All sections are scrollable via navigation
8. ✅ Responsive on mobile/tablet/desktop
9. ✅ Color scheme matches specification
10. ✅ All icons display correctly
