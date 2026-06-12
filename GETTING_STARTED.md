# Getting Started with Your Portfolio

## 🚀 Quick Start

### Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production
```bash
npm run build
npm start
```

## ✏️ Personalize Your Portfolio

### Step 1: Update Hero Section
Edit `components/sections/Hero.tsx`:
- Change headline from "Senior Frontend Developer & AI Builder" to your title
- Update description with your experience
- Modify CTA button text and links

### Step 2: Update About Section
Edit `components/sections/About.tsx`:
- Replace placeholder bio text
- Update statistics (years, projects, team members, satisfaction)
- Add your key achievements

### Step 3: Add Your Projects
Edit `components/sections/Projects.tsx`:
1. Update the `projects` array
2. Add project title, description, technologies
3. Add GitHub repo link
4. Add live demo URL
5. Mark featured projects with `featured: true`

Example:
```typescript
{
  id: 1,
  title: 'Your Project Name',
  description: 'What your project does...',
  technologies: ['React', 'Node.js', 'MongoDB'],
  link: 'https://yourproject.com',
  github: 'https://github.com/yourusername/project',
  featured: true,
}
```

### Step 4: Update Contact Information
Edit `components/sections/Contact.tsx`:
- Update email address
- Add your phone number
- Set your location
- Add social media profiles

Edit `components/layout/Footer.tsx`:
- Update social media links
- Add your actual social profiles

### Step 5: Customize Colors & Branding
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#0f172a',        // Dark background
  secondary: '#1e293b',      // Lighter background
  accent: '#3b82f6',         // Primary action color
  'accent-hover': '#1d4ed8', // Hover state
}
```

### Step 6: Update Navigation & Branding
Edit `components/layout/Navbar.tsx`:
- Change "Dev" logo to your name/brand
- Update nav links if needed

## 📋 Add Skills

Edit `components/sections/Skills.tsx`:
1. Update skill categories in `skillCategories` array
2. Add your actual skills in each category
3. Update proficiency percentages at the bottom

## 🔗 Add Social Links

Update social media links in:
- `components/layout/Footer.tsx` - Footer social links
- `components/sections/Contact.tsx` - Contact page social links

Replace `#` with actual URLs:
- GitHub: `https://github.com/yourusername`
- LinkedIn: `https://linkedin.com/in/yourprofile`
- Twitter: `https://twitter.com/yourusername`
- Email: `mailto:your.email@example.com`

## 📞 Contact Form Setup

The contact form is ready but needs backend configuration:

### Option 1: Using Nodemailer (Simple)
1. Create `.env.local` in project root:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your.email@gmail.com
SMTP_PASS=your_app_password
SMTP_FROM=noreply@yourportfolio.com
```

2. Create `pages/api/contact.ts`:
```typescript
import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.SMTP_USER,
      subject: `New Portfolio Message from ${req.body.name}`,
      html: `
        <h2>New Message</h2>
        <p><strong>From:</strong> ${req.body.name}</p>
        <p><strong>Email:</strong> ${req.body.email}</p>
        <p><strong>Message:</strong></p>
        <p>${req.body.message}</p>
      `,
    });

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
```

### Option 2: Using Third-Party Service
- Formspree: https://formspree.io
- EmailJS: https://www.emailjs.com
- SendGrid: https://sendgrid.com

## 🎨 Theme Customization

### Dark Mode (Default)
The site defaults to dark theme. To change:

Edit `components/layout/Navbar.tsx`:
```typescript
<ThemeProvider attribute="class" defaultTheme="light" enableSystem>
```

### Custom Fonts
Edit `styles/globals.css` and `tailwind.config.js` to add custom fonts.

## 📱 Assets & Media

### Add Profile Picture
1. Place image in `public/` folder
2. Update About section to use it:
```typescript
<img src="/your-image.jpg" alt="Your Name" className="rounded-full" />
```

### Add Project Screenshots
1. Place screenshots in `public/projects/`
2. Update Projects section with images

## 🔍 SEO Optimization

Update metadata in `pages/index.tsx`:
```typescript
<Head>
  <title>Your Name | Full Stack Developer</title>
  <meta name="description" content="Your professional summary" />
  <meta property="og:title" content="Your Name | Developer" />
  <meta property="og:description" content="Your description" />
  <meta property="og:image" content="https://yourportfolio.com/og-image.jpg" />
</Head>
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your repository
5. Deploy with one click

### Custom Domain
In Vercel dashboard:
1. Go to Settings → Domains
2. Add your domain
3. Follow DNS configuration steps

### Environment Variables
In Vercel dashboard:
1. Go to Settings → Environment Variables
2. Add `.env.local` variables
3. Redeploy

## 📊 Analytics

### Add Google Analytics
1. Get your GA ID from Google
2. Add to `.env.local`:
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

3. Update `pages/index.tsx`:
```typescript
<script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} />
```

## 🔧 Development Tips

### Hot Reload
Changes automatically reload in dev mode - just save and refresh!

### Debugging
- Use `npm run lint` to find code issues
- Use `npm run type-check` to find TypeScript errors
- Check browser console for runtime errors

### Performance
- Use Next.js Image component for images
- Split large components
- Use React.memo for expensive components
- Code splitting happens automatically

## 📚 File Structure Reference

```
pages/
├── _app.tsx           → Root component, global styles
├── index.tsx          → Home page
└── api/               → Backend endpoints

components/
├── layout/
│   ├── Navbar.tsx     → Navigation bar
│   └── Footer.tsx     → Footer
├── sections/
│   ├── Hero.tsx       → Landing section
│   ├── About.tsx      → About section
│   ├── Skills.tsx     → Skills section
│   ├── Projects.tsx   → Projects showcase
│   └── Contact.tsx    → Contact form
└── providers/
    └── ThemeProvider.tsx → Dark mode provider

styles/
└── globals.css        → Global styles & Tailwind

.github/
└── copilot-instructions.md → Development guide
```

## 🆘 Troubleshooting

**Dev server won't start**
```bash
rm -r .next
npm install
npm run dev
```

**Build fails**
```bash
npm run lint --fix
npm run type-check
npm run build
```

**Styles not loading**
```bash
# Clear Next.js cache
rm -r .next
# Rebuild
npm run build
npm run dev
```

## ✅ Deployment Checklist

- [ ] Updated all personal information
- [ ] Added projects with real links
- [ ] Updated social media profiles
- [ ] Customized colors and branding
- [ ] Added profile picture
- [ ] Set up contact form backend
- [ ] Added custom domain
- [ ] Set up Google Analytics
- [ ] Tested on mobile devices
- [ ] Checked SEO meta tags
- [ ] Deployed to production

## 🎯 Next Steps for AI Integration

1. **Add AI Chat Widget**
   - Create `/pages/api/chat.ts`
   - Integrate OpenAI API
   - Add chat component

2. **Content Generation**
   - Create `/pages/api/generate.ts`
   - Connect to AI model
   - Add UI for content generation

3. **Blog Integration**
   - Create `/pages/blog` directory
   - Set up MDX or markdown support
   - Add AI-powered content suggestions

## 📖 Resources

- Next.js: https://nextjs.org
- React: https://react.dev
- TypeScript: https://www.typescriptlang.org
- Tailwind CSS: https://tailwindcss.com
- Framer Motion: https://www.framer.com/motion
- OpenAI API: https://platform.openai.com

---

**Ready to build? Start with:**
```bash
npm run dev
```

Happy coding! 🚀
