# EcoStore - Next.js Ecommerce Frontend

A production-ready ecommerce frontend built with Next.js 14 (App Router), TypeScript, TailwindCSS, and shadcn/ui, following Domain-Driven Design principles.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14 App Router, TypeScript, TailwindCSS
- **UI Components**: shadcn/ui with Radix primitives and Lucide icons
- **Domain-Driven Design**: Clean architecture with domain, application, and infrastructure layers
- **Environment Switching**: Automatic repository switching between mock (dev) and HTTP (prod)
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Dark Mode**: System preference + manual toggle support
- **Type Safety**: Strict TypeScript with Zod validation
- **Performance**: Server Components by default, Client Components only where needed

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── products/          # Product routes
│   ├── layout.tsx         # Root layout with app shell
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/
│   └── ui/                # shadcn/ui components
├── core/                  # Core utilities
│   ├── env/               # Environment validation
│   ├── http/              # HTTP client wrapper
│   └── utils/             # Utility functions
├── shared/                # Shared components and utilities
│   ├── components/        # App-specific components
│   ├── hooks/             # Custom hooks
│   └── lib/               # Shared libraries
└── domains/               # Domain-driven design
    └── product/           # Product domain
        ├── domain/         # Entities and interfaces
        ├── application/    # Use cases and DTOs
        ├── infrastructure/ # Repositories
        └── ui/            # Domain-specific UI components
```

## 🛠️ Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd frontend-eco
   npm install
   ```

2. **Environment Configuration:**
   ```bash
   # Copy environment files
   cp env.example .env.local
   
   # Development
   cp env.development .env.local
   
   # Production
   cp env.production .env.local
   ```

3. **Environment Variables:**
   ```bash
   # Required
   NODE_ENV=development|production
   
   # Required in production
   NEXT_PUBLIC_API_BASE_URL=https://api.yourdomain.com/api
   ```

### Development

```bash
# Start development server
npm run dev

# Type checking
npm run typecheck

# Linting
npm run lint

# Formatting
npm run format
```

### Production

```bash
# Build
npm run build

# Start production server
npm run start
```

## 🎨 shadcn/ui Components

The project includes pre-configured shadcn/ui components:

- **Button** - Various button variants and sizes
- **Card** - Content containers with header, content, and footer
- **Input** - Form input fields
- **Badge** - Status indicators and labels
- **Skeleton** - Loading placeholders
- **Separator** - Visual dividers
- **Dialog** - Modal dialogs
- **Dropdown Menu** - Context menus
- **Toast** - Notification system
- **Pagination** - Page navigation
- **Tabs** - Tabbed content
- **Alert** - Status messages

### Adding New shadcn/ui Components

1. **Install component:**
   ```bash
   npx shadcn@latest add [component-name]
   ```

2. **Import and use:**
   ```tsx
   import { ComponentName } from '@/components/ui/component-name';
   ```

## 🏛️ Domain-Driven Design

### Product Domain

The product domain demonstrates the DDD implementation:

- **Domain Layer**: `Product` entity and `ProductRepository` interface
- **Application Layer**: Use cases (`getProducts`, `getProductBySlug`) and DTOs
- **Infrastructure Layer**: Mock and HTTP repository implementations
- **UI Layer**: Domain-specific components and hooks

### Repository Pattern

The app automatically switches repositories based on environment:

- **Development**: `ProductRepositoryMock` with static data
- **Production**: `ProductRepositoryHttp` with API integration

```typescript
import { getProductRepo } from '@/domains/product';

const repo = getProductRepo(); // Automatically selects based on NODE_ENV
```

## 🔧 Configuration

### TailwindCSS

- Custom design tokens via CSS variables
- shadcn/ui color system
- Responsive breakpoints
- Dark mode support

### TypeScript

- Strict mode enabled
- Path aliases (`@/*` → `src/`)
- Domain-specific types
- Zod schema validation

### ESLint + Prettier

- Next.js recommended rules
- Prettier integration
- TypeScript support
- Consistent code formatting

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your repository
2. Set environment variables
3. Deploy automatically

### Other Platforms

1. Build the project: `npm run build`
2. Set `NODE_ENV=production`
3. Set `NEXT_PUBLIC_API_BASE_URL`
4. Deploy the `.next` folder

## 📱 Features

### Product Management

- Product listing with search
- Product detail pages
- Responsive grid layout
- Loading states and error handling

### User Experience

- Responsive navigation
- Search functionality
- Dark/light theme toggle
- Toast notifications
- Skeleton loading states

### Performance

- Server Components for static content
- Client Components only for interactivity
- Image optimization with Next.js Image
- Efficient re-rendering

## 🔮 Next Steps

### Immediate Enhancements

1. **Cart Domain**: Implement shopping cart functionality
2. **User Authentication**: Add user management
3. **Checkout Flow**: Payment integration
4. **Product Filters**: Advanced search and filtering

### Future Features

1. **Wishlist**: Save favorite products
2. **Reviews**: Product ratings and comments
3. **Inventory**: Real-time stock management
4. **Analytics**: User behavior tracking
5. **PWA**: Progressive web app features

## 🤝 Contributing

1. Follow the existing code structure
2. Use TypeScript for all new code
3. Follow the established naming conventions
4. Add tests for new functionality
5. Update documentation as needed

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For questions or issues:

1. Check the documentation
2. Review existing issues
3. Create a new issue with details
4. Contact the development team

---

Built with ❤️ using Next.js, TypeScript, and shadcn/ui
