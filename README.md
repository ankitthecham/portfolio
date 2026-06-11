# Portfolio Website

A modern portfolio website built with Next.js, React, and TypeScript.

## Features

- Modern, responsive design
- Sections for About, Skills, and Projects
- Beautiful gradient background
- Smooth animations and transitions
- Mobile-friendly layout

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Building for Production

```bash
npm run build
npm run start
```

## Deployment on Vercel

### Option 1: Using Vercel CLI

1. Install Vercel CLI (if not already installed):
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: Connect GitHub Repository

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Add New" → "Project"
4. Import your GitHub repository
5. Vercel will automatically detect Next.js and deploy

## Customization

Edit `app/page.tsx` to update your portfolio content. Update the styles in `app/page.module.css` to match your preferences.

## Project Structure

```
.
├── app/
│   ├── page.tsx           # Main portfolio page
│   ├── page.module.css    # Page styles
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── package.json
├── next.config.js
└── tsconfig.json
```

## License

MIT
