# Portfolio Bento

Personal portfolio website with bento-style UI built with Next.js 14+

## Features

- 🎨 Modern bento-grid layout design
- ⚡ Built with Next.js 14+ App Router
- 🎭 Smooth animations with Framer Motion
- 🎨 Styled with Tailwind CSS
- 🌙 Dark mode support
- 📱 Fully responsive design
- ⚡ TypeScript for type safety

## Tech Stack

- **Framework:** Next.js 14+
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### Installation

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

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Project Structure

```
portfolio-bento/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── BentoGrid.tsx
│   └── BentoCard.tsx
├── lib/
│   └── utils.ts
├── public/
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── tsconfig.json
```

## Customization

### Updating Content

- Edit `app/page.tsx` to update the main content
- Modify `app/layout.tsx` to change metadata and layout
- Customize colors in `tailwind.config.js` and `app/globals.css`

### Adding New Components

- Create new components in the `components/` directory
- Use the BentoCard component for consistent styling

## Deployment

### Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/AvinashNayak27/portfolio-bento)

### Build for Production

```bash
npm run build
npm run start
```

## License

MIT License - feel free to use this project for your own portfolio!

## Author

Avinash Nayak - [GitHub](https://github.com/AvinashNayak27)

---

Built with ❤️ using Next.js and Tailwind CSS
