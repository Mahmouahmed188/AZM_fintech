# AZM Fintech - Modern Fintech Website (Bilingual)

A modern, high-end fintech website redesign built with Next.js, Tailwind CSS, and Framer Motion with full internationalization support for Arabic (default) and English.

## 🚀 Features

- **Modern Design**: Clean, professional fintech-focused design with glassmorphism effects
- **Internationalization**: Full Arabic/English support with Arabic as default language
- **RTL/LTR Support**: Automatic layout switching for right-to-left and left-to-right
- **Language Switcher**: Instant language switching without page reload
- **Responsive**: Mobile-first responsive design that works on all devices
- **Animations**: Smooth micro-interactions and animations using Framer Motion
- **Components**: Reusable, production-ready components
- **Performance**: Optimized for fast loading and smooth user experience
- **Accessibility**: Semantic HTML and accessible design patterns
- **SEO-Friendly**: Language-specific routing and meta tags

## 🛠 Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with RTL support
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Internationalization**: next-intl
- **Language**: TypeScript
- **State Management**: React Hooks
- **Routing**: Next.js i18n routing

## 📁 Project Structure

```
src/
├── app/
│   ├── [locale]/            # Internationalized routes
│   │   ├── layout.tsx       # Locale-specific layout with RTL/LTR
│   │   └── page.tsx         # Localized homepage
│   └── globals.css          # Global styles with RTL support
├── components/
│   ├── Header.tsx           # Navigation header with language switcher
│   ├── LanguageSwitcher.tsx  # Language switching component
│   ├── Hero.tsx             # Hero section with glassmorphism
│   ├── About.tsx            # About section with cards
│   ├── TargetSectors.tsx    # Target sectors section
│   ├── Services.tsx         # Services grid with hover effects
│   ├── Projects.tsx         # Projects/Case studies section
│   ├── Partners.tsx         # Partners/Clients logo grid
│   ├── CallToAction.tsx     # CTA section with gradient
│   └── Footer.tsx           # Footer with company info
├── lib/
│   └── navigation.ts        # Internationalized navigation
├── messages/
│   ├── ar.json             # Arabic translations
│   └── en.json             # English translations
├── middleware.ts           # Next.js i18n middleware
└── i18n-request.ts         # i18n configuration
```

## 🎨 Design System

### Primary Color
- **Primary**: #9C4C9D (Purple)
- **Primary Light**: #B86BB9
- **Primary Dark**: #7A3B7B

### Secondary Colors
- White, light gray, dark gray for clean fintech aesthetic

### Design Features
- **Glassmorphism**: Subtle blur effects for modern look
- **Gradients**: Soft gradients using primary color
- **Hover Effects**: Interactive hover states with smooth transitions
- **Animations**: Entrance animations and micro-interactions

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Open Browser**:
   - Default Arabic: [http://localhost:3000](http://localhost:3000)
   - English: [http://localhost:3000/en](http://localhost:3000/en)
   - Arabic: [http://localhost:3000/ar](http://localhost:3000/ar)

4. **Build for Production**:
   ```bash
   npm run build
   ```

## 🌐 Internationalization Features

### Language Support
- **Arabic (العربية)**: Default language, RTL layout
- **English**: Secondary language, LTR layout

### Language Switching
- **Header Switcher**: Click language button in navigation
- **Instant Switch**: No page reload required
- **Persistent**: Language preference saved in cookies
- **URL Routing**: `/ar/` for Arabic, `/en/` for English

### RTL/LTR Support
- **Automatic Layout**: HTML `dir` attribute switches based on locale
- **Text Alignment**: Proper text direction for both languages
- **Component Layout**: UI components adapt to text direction
- **CSS Utilities**: Tailwind utilities for RTL fixes

### Translation Structure
```
messages/
├── ar.json    # Complete Arabic translations
└── en.json    # Complete English translations
```

### Translation Usage
```tsx
import { useTranslations } from 'next-intl';

function Component() {
  const t = useTranslations('hero');
  
  return <h1>{t('title')}</h1>; // Uses correct language
}
```

## 📄 Sections Overview

### 1. Hero Section
- Bold headline about Fintech & Digital Transformation
- Glassmorphism effects with floating elements
- Primary CTA button with gradient design
- Modern fintech illustration with abstract shapes

### 2. About Section
- Company introduction with mission, vision, and values
- Animated cards with hover effects
- Statistics showcase
- Professional layout with responsive design

### 3. Target Sectors
- Grid-based sector cards
- Business Sector, Financial Services, End User categories
- Hover effects with primary color glow
- Responsive grid layout

### 4. Products & Services
- Comprehensive services grid
- Each service includes icon, title, description, and features
- Hover effects and smooth transitions
- Custom solutions CTA section

### 5. Projects/Case Studies
- Modern card layout for project showcases
- Project categories and descriptions
- Smooth hover transitions
- View all projects CTA

### 6. References/Clients
- Clean logo grid layout
- Statistics showcase
- Client categories
- Partnership opportunities

### 7. Call to Action
- Gradient background using primary color
- Contact information display
- Multiple CTA buttons
- Social proof elements

### 8. Footer
- Company information and quick links
- Contact details
- Social media icons
- Scroll to top functionality

## 🎯 Key Features Implemented

### ✅ Core Features
- [x] Next.js 14 with App Router
- [x] Tailwind CSS setup with custom theme
- [x] Framer Motion animations
- [x] Responsive design (mobile-first)
- [x] Component-based architecture

### ✅ Design Elements
- [x] Primary color (#9C4C9D) consistently applied
- [x] Glassmorphism effects
- [x] Gradient backgrounds
- [x] Smooth animations and transitions
- [x] Hover effects with glow states

### ✅ Sections
- [x] Modern Hero section with floating elements
- [x] About section with animated cards
- [x] Target Sectors grid with hover effects
- [x] Services showcase with features
- [x] Projects/Case studies display
- [x] Partners/Clients logo grid
- [x] CTA section with gradient design
- [x] Comprehensive footer

### ✅ Performance & UX
- [x] Semantic HTML structure
- [x] Accessibility considerations
- [x] Smooth scrolling navigation
- [x] Loading animations
- [x] Micro-interactions

## 🎨 Custom CSS Classes

### Glassmorphism Effects
```css
.glassmorphism {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
```

### Hover Effects
```css
.hover-glow:hover {
  box-shadow: 0 0 30px rgba(156, 76, 157, 0.3);
  transform: translateY(-2px);
  transition: all 0.3s ease;
}
```

### Text Gradient
```css
.text-gradient {
  background: linear-gradient(135deg, #9C4C9D 0%, #7A3B7B 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

## 📱 Mobile Optimization

- Responsive grid layouts
- Mobile-friendly navigation with hamburger menu
- Touch-friendly button sizes
- Optimized typography for mobile screens
- Smooth mobile animations

## 🔄 Future Enhancements

- Blog/News section
- Testimonials carousel
- Live chat integration
- Advanced filtering for projects
- Dark mode toggle
- Multi-language support (Arabic)
- Contact form with validation

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**AZM Fintech** - Transforming Finance with Innovative Technology 🚀