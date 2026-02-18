# Portfolio Bento - Modern Next.js 14 Portfolio

![Portfolio Preview](https://avatars.githubusercontent.com/u/92907147?v=4)

A modern, responsive portfolio website built with Next.js 14, featuring a beautiful bento-style UI layout, dark mode support, smooth animations, and GitHub API integration.

## ✨ Features

- 🎨 **Bento-style UI** - Modern card-based grid layout
- 🌓 **Dark/Light Mode** - Seamless theme switching with next-themes
- ⚡ **Next.js 14** - Latest features including App Router and Server Components
- 🎭 **Framer Motion** - Smooth animations and transitions
- 🎨 **Tailwind CSS** - Utility-first styling with custom design system
- 🔗 **GitHub API Integration** - Automatically fetch and display your repositories
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🔍 **SEO Optimized** - Complete meta tags and Open Graph support
- ♿ **Accessible** - WCAG compliant with proper ARIA labels
- 🚀 **Performance Optimized** - Fast page loads and smooth interactions

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Theme:** next-themes
- **Deployment:** Vercel (recommended)

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/AvinashNayak27/portfolio-bento.git
cd portfolio-bento
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Create environment file (optional):
```bash
cp .env.local.example .env.local
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🛠️ Configuration

### Update Personal Information

Edit the following files with your information:

1. **app/layout.tsx** - Update metadata and SEO information
2. **components/Hero.tsx** - Update name, bio, and social links
3. **components/About.tsx** - Update about section
4. **components/Experience.tsx** - Add your work experience
5. **components/Skills.tsx** - Update your skills
6. **components/Achievements.tsx** - Add your achievements
7. **components/Contact.tsx** - Update contact information
8. **components/Projects.tsx** - Update GitHub username for auto-fetching repos

### GitHub API

Projects are automatically fetched from GitHub API. To use your repositories:

- Update the username in `components/Projects.tsx`:
```typescript
fetch('https://api.github.com/users/YOUR_USERNAME/repos?sort=updated&per_page=6')
```

For higher rate limits, add a GitHub Personal Access Token in `.env.local`:
```
GITHUB_TOKEN=your_token_here
```

## 📁 Project Structure

```
portfolio-bento/
├── app/
│   ├── api/
│   │   └── github/
│   │       └── route.ts          # GitHub API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout with metadata
│   └── page.tsx                  # Home page
├── components/
│   ├── About.tsx                 # About section
│   ├── Achievements.tsx          # Achievements section
│   ├── BentoCard.tsx            # Reusable card component
│   ├── BentoGrid.tsx            # Grid layout wrapper
│   ├── Contact.tsx              # Contact section
│   ├── Experience.tsx           # Experience timeline
│   ├── Hero.tsx                 # Hero section
│   ├── Projects.tsx             # Projects with GitHub API
│   ├── Skills.tsx               # Skills section
│   ├── ThemeProvider.tsx        # Theme context provider
│   └── ThemeToggle.tsx          # Dark/light mode toggle
├── lib/
│   └── github.ts                # GitHub API utilities
├── public/                      # Static assets
├── next.config.js              # Next.js configuration
├── tailwind.config.js          # Tailwind configuration
└── tsconfig.json               # TypeScript configuration
```

## 🎨 Customization

### Colors

Update the color scheme in `app/globals.css`:

```css
:root {
  --primary: 262.1 83.3% 57.8%;
  --secondary: 210 40% 96.1%;
  /* ... more colors */
}
```

### Animations

Customize animations in component files using Framer Motion:

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  {/* content */}
</motion.div>
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build
4. Your site will be live in minutes!

### Other Platforms

You can also deploy to:
- **Netlify**
- **AWS Amplify**
- **Railway**
- **Render**

Build command: `npm run build`  
Output directory: `.next`

## 📝 License

MIT License - feel free to use this project for your own portfolio!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

**Avinash Nayak**
- GitHub: [@AvinashNayak27](https://github.com/AvinashNayak27)
- Twitter: [@Avinashnayak27](https://twitter.com/Avinashnayak27)
- Website: [bento.me/avinashnayak](https://bento.me/avinashnayak)

## ⭐ Show your support

Give a ⭐️ if you like this project!

---

Built with ❤️ using Next.js 14, Tailwind CSS, and Framer Motion