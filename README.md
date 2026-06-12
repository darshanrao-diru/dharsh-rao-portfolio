# Senior Frontend Developer Portfolio

A modern, high-performance portfolio website built with Next.js, React, TypeScript, and Tailwind CSS. Features 8+ years of professional experience with a focus on Gen AI integration.

## ✨ Features

- **Modern Design**: Responsive, pixel-perfect design with smooth animations
- **Dark/Light Theme**: Automatic theme switching with system preference detection
- **Performance**: Built-in optimization and accessibility best practices
- **AI-Ready**: Pre-configured for Gen AI integration and API routes
- **TypeScript**: Full type safety across the application
- **Mobile Responsive**: Works perfectly on all device sizes
- **SEO Optimized**: Meta tags and structured data included

## 🛠 Tech Stack

- **Framework**: Next.js 12.3.4
- **Language**: TypeScript
- **Styling**: Tailwind CSS with dark mode
- **Animation**: Framer Motion
- **Icons**: React Icons
- **Theme**: next-themes

## 🚀 Quick Start

### Prerequisites
- Node.js 14+
- npm or yarn

### Installation & Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your portfolio!

### Available Commands

```bash
npm run dev          # Start development server
npm run build        # Create production build
npm start            # Start production server
npm run lint         # Run ESLint checks
npm run type-check   # Check TypeScript types
```

## 📖 Getting Started

**See [GETTING_STARTED.md](GETTING_STARTED.md) for detailed setup instructions.**

### Quick Customization

1. **Personal Info**: Edit `components/sections/Hero.tsx` and `components/sections/Contact.tsx`
2. **Projects**: Update `components/sections/Projects.tsx`
3. **Skills**: Modify `components/sections/Skills.tsx`
4. **Colors**: Edit `tailwind.config.js`
5. **Social Links**: Update `components/layout/Footer.tsx`

## 📁 Project Structure

```
bio/
├── components/
│   ├── layout/        # Navbar, Footer
│   ├── sections/      # Hero, About, Skills, Projects, Contact
│   ├── providers/     # ThemeProvider
│   └── ui/            # Reusable components
├── pages/
│   ├── index.tsx      # Home page
│   ├── _app.tsx       # App wrapper
│   └── api/           # API routes
├── styles/
│   └── globals.css    # Global styles
├── public/            # Static assets
└── .github/
    └── copilot-instructions.md  # Development guide
```

## 🎨 Sections

- **Hero**: Eye-catching landing with CTA buttons
- **About**: Background, achievements, and key stats
- **Skills**: Technical expertise with proficiency bars
- **Projects**: Featured and additional projects showcase
- **Contact**: Contact form and social media links

## 🔧 Configuration

### Update Brand Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#0f172a',        // Dark background
  secondary: '#1e293b',      // Lighter background
  accent: '#3b82f6',         // Primary action
  'accent-hover': '#1d4ed8', // Hover state
}
```

### Environment Variables
Create `.env.local`:
```
NEXT_PUBLIC_GA_ID=your_ga_id
SMTP_HOST=your_smtp_host
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASS=your_password
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy with one click

### Other Platforms
- Netlify
- AWS Amplify
- Self-hosted (Docker, Node.js)

## 🤖 AI Integration

The portfolio is ready for Gen AI features:

- `/pages/api/` - Ready for API endpoints
- Pre-configured for OpenAI, LangChain, etc.
- Contact form template for backend implementation

## 📊 Performance

- Static generation for pages
- Automatic code splitting
- Image optimization with Next.js
- CSS minimization with Tailwind
- Browser caching optimization

## ♿ Accessibility

- WCAG 2.1 compliance
- Semantic HTML structure
- Keyboard navigation support
- Dark mode for reduced eye strain
- Proper color contrast ratios

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔒 Best Practices

- Type-safe TypeScript configuration
- ESLint for code quality
- Responsive mobile-first design
- Performance optimization enabled
- SEO best practices implemented

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)

## 🐛 Troubleshooting

**Port 3000 already in use?**
```bash
npm run dev -- -p 3001
```

**Build issues?**
```bash
npm run lint --fix
npm run type-check
rm -r .next && npm run build
```

**Dependencies not installing?**
```bash
rm -r node_modules package-lock.json
npm install
```

## 📝 License

Open source - feel free to use as template for your portfolio.

## 🤝 Contributing

This is your personal portfolio. Customize it with your own content and make it yours!

---

**Ready to build? Run `npm run dev` and start customizing!** 🎉

For detailed setup instructions, see [GETTING_STARTED.md](GETTING_STARTED.md)
