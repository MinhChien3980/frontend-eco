# frontend-eco

A modern ecommerce frontend built with Next.js 15, TypeScript, and TailwindCSS.

## Tech Stack

- **Next.js 15** - App Router, Server Components
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **shadcn/ui** - UI components
- **Zod** - Schema validation

## Project Structure

```
src/
├── app/                    # Next.js pages
│   ├── products/          # Product pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/ui/          # shadcn/ui components
├── core/                  # Core utilities
│   ├── env/               # Environment config
│   ├── http/              # HTTP client
│   └── utils/             # Utilities
├── domains/               # Business domains
│   └── product/           # Product domain
└── shared/                # Shared components
```

## Environment Files

- `env.example` - Example environment variables
- `env.development` - Development configuration
- `env.production` - Production configuration

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment:**
   ```bash
   cp env.development .env.local
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open:** http://localhost:3000

## Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run typecheck  # Type checking
npm run format     # Format code
```

## Environment Variables

```bash
NODE_ENV=development|production
NEXT_PUBLIC_API_BASE_URL=https://api.example.com
```

## Features

- 🛍️ Product catalog
- 📱 Responsive design
- 🌙 Dark mode support
- 🎨 Modern UI components
- ⚡ Fast performance
- 🔧 Type-safe development

## License

MIT
