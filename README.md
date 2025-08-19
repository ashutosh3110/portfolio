# Modern React Portfolio

A stunning, modern portfolio website built with React, Tailwind CSS, and Framer Motion. Features a profile image background, gradient colors, smooth animations, and an infinite scrolling testimonials section.

## ✨ Features

- **Modern Design**: Clean, professional design with gradient colors and glassmorphism effects
- **Profile Image Background**: Hero section with profile image as background and gradient overlays
- **Smooth Animations**: Powered by Framer Motion for engaging user interactions
- **Infinite Scrolling**: Testimonials and achievements sections with continuous scrolling animations
- **Responsive Design**: Fully responsive across all devices
- **Interactive Elements**: Hover effects, scroll-triggered animations, and smooth transitions
- **Contact Form**: Functional contact form with validation and submission feedback
- **Performance Optimized**: Optimized for fast loading and smooth performance

## 🚀 Technologies Used

- **React 18** - Modern React with hooks and functional components
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **Framer Motion** - Production-ready motion library for React
- **React Icons** - Popular icon library for React
- **React Intersection Observer** - For scroll-triggered animations

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd modern-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the portfolio

## 🎨 Customization

### Colors
The portfolio uses a custom color palette defined in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#f0f9ff',
    // ... more shades
    900: '#0c4a6e',
  },
  secondary: {
    50: '#fdf4ff',
    // ... more shades
    900: '#701a75',
  },
  accent: {
    50: '#fefce8',
    // ... more shades
    900: '#713f12',
  }
}
```

### Profile Image
Update the profile image in the Hero component:
```javascript
// In src/components/Hero.js
backgroundImage: `url('YOUR_IMAGE_URL_HERE')`
```

### Content
- Update personal information in each component
- Modify project details in `src/components/Projects.js`
- Adjust skills and expertise in `src/components/Skills.js`
- Update contact information in `src/components/Contact.js`

### Animations
Custom animations are defined in `tailwind.config.js`:
- `float` - Floating animation
- `slide-left/right` - Infinite scrolling animations
- `gradient` - Gradient animation
- `shimmer` - Shimmer effect

## 📱 Sections

1. **Hero Section** - Profile image background with animated content
2. **About** - Personal information with animated stats
3. **Projects** - Portfolio projects with hover effects
4. **Skills** - Technical skills with animated progress bars
5. **Infinite Scroll** - Testimonials and achievements with continuous scrolling
6. **Contact** - Contact form and information
7. **Footer** - Links and social media

## 🎯 Key Features Explained

### Infinite Scrolling
The infinite scrolling effect is achieved by:
- Duplicating content sets
- Using CSS animations with `animate-slide-left` and `animate-slide-right`
- Custom keyframes for smooth transitions

### Profile Image Background
- Background image with opacity overlay
- Multiple gradient layers for depth
- Animated floating elements
- Responsive design considerations

### Gradient Effects
- Custom gradient text using `bg-clip-text`
- Animated gradient backgrounds
- Gradient buttons and cards
- Smooth color transitions

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, feel free to reach out!

---

**Built with ❤️ using React, Tailwind CSS, and Framer Motion**
