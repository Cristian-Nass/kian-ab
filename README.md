# Kian AB - Software Development Company Website

A modern, professional website for Kian AB, showcasing software products and web development services.

## 🚀 Features

### Website Sections

1. **Hero Section**

   - Eye-catching animated gradient background
   - Clear value proposition
   - Call-to-action buttons
   - Company statistics

2. **Services Section**

   - Mobile App Development
   - Web Application Development
   - UI/UX Design
   - Cloud Solutions
   - Database Design
   - API Development

3. **Products Section**

   - TaskMaster Pro - Project management app
   - DataViz Analytics - Business intelligence tool
   - SecureAuth Suite - Authentication solution
   - CloudSync Storage - Cloud storage platform
   - Custom solutions CTA

4. **About Section**

   - Company story
   - Core values
   - Technology stack showcase

5. **Contact Section**

   - Contact form with validation
   - Contact information
   - Business hours
   - Call scheduling CTA

6. **Professional Header & Footer**
   - Sticky navigation with scroll effects
   - Mobile-responsive menu
   - Social media links
   - Quick navigation links

### Design Features

- ✨ Modern gradient designs
- 🎨 Beautiful animations and transitions
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎯 Smooth scrolling navigation
- 💫 Interactive hover effects
- 🌈 Tailwind CSS styling
- ⚡ Fast performance with React + Vite

## 🛠️ Technology Stack

- **Frontend Framework**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Routing**: React Router v7
- **Build Tool**: Vite
- **Package Manager**: Yarn

## 📦 Installation

All dependencies are already installed. The project includes:

```json
{
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-router-dom": "^7.9.3",
  "tailwindcss": "^4.1.14"
}
```

## 🚀 Getting Started

### Development Server

```bash
yarn dev
```

The website will be available at `http://localhost:5173`

### Build for Production

```bash
yarn build
```

### Preview Production Build

```bash
yarn preview
```

## 📁 Project Structure

```
kian-ab/
├── src/
│   ├── components/
│   │   ├── Header.tsx       # Navigation header with scroll effects
│   │   ├── Hero.tsx         # Hero section with animations
│   │   ├── Services.tsx     # Services showcase
│   │   ├── Products.tsx     # Products catalog
│   │   ├── About.tsx        # Company information
│   │   ├── Contact.tsx      # Contact form and info
│   │   └── Footer.tsx       # Footer with links
│   ├── App.tsx              # Main app component
│   ├── App.css              # Custom animations and effects
│   ├── index.css            # Global styles and Tailwind
│   └── main.tsx             # App entry point
├── public/                  # Static assets
└── index.html              # HTML template
```

## 🎨 Customization Guide

### Update Company Information

1. **Company Name & Logo**: Edit `src/components/Header.tsx` and `src/components/Footer.tsx`
2. **Contact Details**: Update `src/components/Contact.tsx` and `src/components/Footer.tsx`
3. **Hero Content**: Modify `src/components/Hero.tsx`
4. **Statistics**: Edit the stats in `src/components/Hero.tsx`

### Modify Services

Edit the `services` array in `src/components/Services.tsx`:

```typescript
const services = [
  {
    icon: <svg>...</svg>,
    title: 'Your Service',
    description: 'Service description',
    features: ['Feature 1', 'Feature 2', ...]
  }
];
```

### Update Products

Edit the `products` array in `src/components/Products.tsx`:

```typescript
const products = [
  {
    name: 'Product Name',
    category: 'Category',
    description: 'Description',
    image: '🚀', // Emoji or image URL
    features: ['Feature 1', ...],
    price: 'Pricing',
    color: 'from-blue-500 to-cyan-500' // Gradient colors
  }
];
```

### Change Colors

The website uses Tailwind CSS. Main color schemes:

- Primary: Blue (`blue-600`) to Purple (`purple-600`)
- Customize in component files by changing Tailwind classes

### Add Social Media Links

Update the social media icons in `src/components/Footer.tsx`:

```tsx
<a href="https://twitter.com/yourhandle" ...>
<a href="https://github.com/yourcompany" ...>
<a href="https://linkedin.com/company/yourcompany" ...>
```

## 🔧 Contact Form Integration

The contact form in `src/components/Contact.tsx` currently logs to console. To connect it to a backend:

1. **Option 1: Email Service (e.g., EmailJS)**

   ```typescript
   import emailjs from "@emailjs/browser";
   // Add EmailJS configuration
   ```

2. **Option 2: Backend API**

   ```typescript
   const handleSubmit = async (e) => {
     e.preventDefault();
     await fetch("https://your-api.com/contact", {
       method: "POST",
       body: JSON.stringify(formData),
     });
   };
   ```

3. **Option 3: Serverless Function (Netlify/Vercel)**
   - Create a serverless function to handle form submissions

## 📱 Mobile Responsiveness

The website is fully responsive with breakpoints:

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎯 Performance Optimization

- Lazy loading ready
- Optimized animations with CSS
- Minimal dependencies
- Fast build with Vite
- Code splitting enabled

## 🚀 Deployment

### Deploy to Vercel

```bash
vercel --prod
```

### Deploy to Netlify

```bash
netlify deploy --prod
```

### Deploy to GitHub Pages

1. Update `vite.config.ts` with base path
2. Run `yarn build`
3. Deploy `dist` folder

## 📄 License

Copyright © 2024 Kian AB. All rights reserved.

## 🤝 Support

For questions or support, contact:

- Email: info@kianab.com
- Phone: +1 (555) 123-4567

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
