# Tax Lawyers - Professional Tax Advisory Website

A modern, responsive website for a tax law firm specializing in international taxation, tax disputes, tax planning, compliance, and consultations. Built with cutting-edge web technologies for an optimal user experience.

## About

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) - React framework with server-side rendering and static generation
- **Language**: [TypeScript](https://www.typescriptlang.org) - Type-safe JavaScript
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com) - Utility-first CSS framework
- **UI Components**: [Lucide React](https://lucide.dev) - Beautiful icon library
- **Code Quality**: [ESLint 9](https://eslint.org) - JavaScript linter

## Project Structure

```
.
├── app/
│   ├── component/           # Reusable React components
│   │   ├── HeroSection.tsx   # Hero banner with call-to-action
│   │   └── Navbar.tsx        # Navigation bar
│   ├── layout.tsx            # Root layout component
│   ├── page.tsx              # Home page
│   └── globals.css           # Global styles
├── public/                   # Static assets (images, etc.)
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── next.config.ts            # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS configuration
└── eslint.config.mjs         # ESLint configuration
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. Clone or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site. The page will automatically update as you make changes to files in the `app/` directory.

### Building for Production

Build the project for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Features

- ✨ Responsive design for mobile, tablet, and desktop
- 🎨 Modern UI with Tailwind CSS styling
- ⚡ Fast performance with Next.js optimization
- 🔒 Type-safe development with TypeScript
- 📱 Mobile-first approach
- 🚀 SEO-friendly server-side rendering

## Available npm Scripts

| Script          | Description                                       |
| --------------- | ------------------------------------------------- |
| `npm run dev`   | Start development server at http://localhost:3000 |
| `npm run build` | Build optimized production bundle                 |
| `npm start`     | Start production server                           |
| `npm run lint`  | Run ESLint to check code quality                  |

## Learn More

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Utility-first CSS framework guide
- [TypeScript Handbook](https://www.typescriptlang.org/docs) - TypeScript documentation
