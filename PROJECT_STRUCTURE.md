# Beauty Web Project - Complete Structure Guide

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture Patterns](#architecture-patterns)
- [Project Structure](#project-structure)
- [Dependencies](#dependencies)
- [Setup Instructions](#setup-instructions)
- [Configuration Files](#configuration-files)
- [Development Guidelines](#development-guidelines)
- [Key Features](#key-features)

## 🎯 Overview

This is a sophisticated **Next.js 15** beauty/booking web application built with **Clean Architecture** principles. The project implements a comprehensive business solution for beauty services with real-time chat, internationalization, and advanced booking capabilities.

### Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + Material-UI
- **State Management**: Zustand
- **Architecture**: Clean Architecture with Dependency Injection
- **Real-time**: Laravel Echo + Pusher
- **Internationalization**: next-intl
- **Forms**: React Hook Form + Zod validation

## 🏛️ Architecture Patterns

### Clean Architecture Layers

```
┌─────────────────────────────────────────┐
│           Presentation Layer            │
│    (React Components, UI, State)       │
├─────────────────────────────────────────┤
│           Application Layer             │
│      (Use Cases, Business Logic)       │
├─────────────────────────────────────────┤
│              Domain Layer               │
│    (Entities, Repository Interfaces)   │
├─────────────────────────────────────────┤
│           Infrastructure Layer          │
│  (HTTP Clients, External Services)     │
└─────────────────────────────────────────┘
```

### Dependency Injection
- **Inversify.js** IoC container
- Repository pattern implementation
- Interface segregation principle
- Use case pattern for business logic

## 📁 Project Structure

```
beauty-web/
├── 📁 public/                          # Static assets
│   ├── 📁 fonts/                       # Custom fonts (SVN-Gilroy family)
│   │   ├── SVN-Gilroy_Black.otf
│   │   ├── SVN-Gilroy_Bold.otf
│   │   └── ... (20+ font variations)
│   ├── 📁 images/
│   │   ├── 📁 banner/                  # Banner images (7 files)
│   │   ├── 📁 footer/                  # Footer assets (app store badges)
│   │   └── 📁 icons/                   # SVG icon collection (46 icons)
│   ├── favicon.ico
│   ├── robots.txt
│   └── *.svg                           # Public SVG assets
│
├── 📁 src/
│   ├── 📁 app/                         # 🚀 Next.js 15 App Router
│   │   ├── 📁 [locale]/               # 🌐 Internationalization routes
│   │   │   ├── 📁 account/            # 👤 User account management
│   │   │   │   ├── 📁 address/        # Address management
│   │   │   │   ├── 📁 appointments/   # Appointment history
│   │   │   │   ├── 📁 orders/         # Order management
│   │   │   │   ├── layout.tsx         # Account layout
│   │   │   │   ├── loading.tsx        # Loading states
│   │   │   │   └── page.tsx           # Account dashboard
│   │   │   ├── 📁 booking/            # 📅 Booking flow
│   │   │   │   ├── page.tsx           # Booking form
│   │   │   │   ├── loading.tsx
│   │   │   │   └── 📁 result/         # Booking confirmation
│   │   │   ├── 📁 brands/             # 🏢 Brand pages
│   │   │   │   ├── 📁 [brand]/        # Dynamic brand routes
│   │   │   │   └── page.tsx           # Brand listing
│   │   │   ├── 📁 category/           # 🏷️ Category pages
│   │   │   │   ├── 📁 services/       # Service categories
│   │   │   │   └── 📁 suggest/        # Suggestions
│   │   │   ├── 📁 products-services/  # 🛍️ Product/Service details
│   │   │   │   ├── 📁 [slug]/         # Dynamic product routes
│   │   │   │   ├── loading.tsx
│   │   │   │   └── page.tsx           # Product listing
│   │   │   ├── 📁 shop/               # 🏪 Shop pages
│   │   │   │   └── 📁 detail/         # Shop details
│   │   │   ├── 📁 tracking/           # 📦 Order tracking
│   │   │   │   └── page.tsx
│   │   │   ├── HomeClient.tsx         # Home page client component
│   │   │   ├── layout.tsx             # Locale-specific layout
│   │   │   └── page.tsx               # Home page
│   │   ├── favicon.ico
│   │   ├── globals.css                # Global styles & imports
│   │   ├── layout.tsx                 # Root layout
│   │   └── *.tsx                      # Additional root pages
│   │
│   ├── 📁 application/                 # 🏛️ APPLICATION LAYER
│   │   ├── 📁 account/                # Account management use cases
│   │   │   ├── 📁 dtos/               # Data Transfer Objects
│   │   │   │   ├── GetAppointmentsDTO.ts
│   │   │   │   ├── GetOrderDetailDTO.ts
│   │   │   │   ├── GetOrdersDTO.ts
│   │   │   │   └── ... (6 DTOs)
│   │   │   └── 📁 usecases/           # Business logic use cases
│   │   │       ├── 📁 address/        # Address management (6 use cases)
│   │   │       ├── 📁 appointment/    # Appointment handling (6 use cases)
│   │   │       ├── 📁 order/          # Order processing (4 use cases)
│   │   │       └── 📁 profile/        # Profile management (3 use cases)
│   │   ├── 📁 authentication/         # 🔐 Authentication logic
│   │   │   ├── authStore.ts           # Authentication state
│   │   │   ├── authValidation.ts      # Validation rules
│   │   │   ├── 📁 dtos/               # Auth DTOs
│   │   │   │   ├── CheckPhoneExistDTO.ts
│   │   │   │   ├── UserDTO.ts
│   │   │   │   └── VerifyOtpDTO.ts
│   │   │   └── 📁 usecases/           # Auth use cases (4 use cases)
│   │   ├── 📁 chat/                   # 💬 Real-time messaging
│   │   │   ├── 📁 dtos/               # Chat DTOs (7 files)
│   │   │   └── 📁 usecases/           # Chat use cases (7 files)
│   │   ├── 📁 initialization/         # ⚙️ App initialization
│   │   │   ├── AccessTokenDTO.ts
│   │   │   └── GetAccessTokenUsecase.ts
│   │   ├── 📁 location/               # 🌍 Geographic data
│   │   │   ├── 📁 dtos/               # Location DTOs
│   │   │   │   ├── CityDTO.ts
│   │   │   │   └── DistrictDTO.ts
│   │   │   └── 📁 usecase/            # Location use cases (3 files)
│   │   ├── 📁 order/                  # 📋 Order management
│   │   │   ├── 📁 dtos/               # Order DTOs
│   │   │   │   ├── BookingDTO.ts
│   │   │   │   └── LookupOrderDTO.ts
│   │   │   └── 📁 usecases/           # Order use cases (2 files)
│   │   ├── 📁 product-service/        # 🛍️ Products & Services
│   │   │   ├── 📁 dtos/               # PnS DTOs (6 files)
│   │   │   └── 📁 usecases/           # PnS use cases (10 files)
│   │   ├── 📁 promotion/              # 🎁 Promotions & discounts
│   │   │   ├── 📁 dtos/
│   │   │   │   └── GetUserPromotionsDTO.ts
│   │   │   └── 📁 usecases/
│   │   │       └── GetUserPromotionsUsecase.ts
│   │   ├── 📁 shop/                   # 🏪 Shop management
│   │   │   ├── 📁 dto/
│   │   │   │   └── ShopDTO.ts
│   │   │   └── 📁 usecases/           # Shop use cases (3 files)
│   │   └── 📁 slider/                 # 🖼️ Banner sliders
│   │       └── 📁 usecases/
│   │           └── GetActiveSliderImagesUsecase.ts
│   │
│   ├── 📁 components/                  # 🎨 PRESENTATION LAYER
│   │   ├── 📁 providers/              # React Context providers
│   │   │   └── AuthProvider.tsx       # Authentication context
│   │   ├── 📁 stores/                 # 🗃️ Zustand state management
│   │   │   ├── 📁 account/            # Account state
│   │   │   │   ├── AccountState.ts
│   │   │   │   ├── 📁 address/        # Address state
│   │   │   │   ├── 📁 appoinment/     # Appointment state
│   │   │   │   └── 📁 order/          # Order state
│   │   │   ├── 📁 address/
│   │   │   │   └── 📁 modal/          # Address modal state
│   │   │   ├── 📁 banner/
│   │   │   │   └── BannerStore.ts
│   │   │   ├── 📁 booking/            # Booking state management
│   │   │   │   ├── BookingAddressStore.ts
│   │   │   │   ├── BookingResultStore.ts
│   │   │   │   ├── BookingStore.ts
│   │   │   │   └── ... (1 more)
│   │   │   ├── 📁 chat/               # Chat state management
│   │   │   │   ├── ChatComponentStore.ts
│   │   │   │   ├── ChatContentStore.ts
│   │   │   │   ├── ChatListStore.ts
│   │   │   │   └── ... (1 more)
│   │   │   ├── 📁 products-services/  # Product state
│   │   │   │   ├── index.ts
│   │   │   │   ├── ProductsServicesStore.ts
│   │   │   │   └── useProductsServices.ts
│   │   │   ├── 📁 promotion/          # Promotion state
│   │   │   └── 📁 shop/               # Shop state
│   │   │       └── ClientShopStore.ts
│   │   └── 📁 ui/                     # 🎨 UI Components
│   │       ├── 📁 Booking/            # Booking flow components
│   │       │   ├── 📁 AppointmentBooking/
│   │       │   ├── 📁 PnsBooking/
│   │       │   ├── BookingComponent.tsx
│   │       │   ├── BookingPnsInfo.tsx
│   │       │   ├── BookingSummary.tsx
│   │       │   └── ... (1 more)
│   │       ├── 📁 Chat/               # Chat interface
│   │       │   ├── ChatComponent.tsx
│   │       │   ├── 📁 ChatContent/    # Chat content components (3 files)
│   │       │   └── 📁 ChatList/       # Chat list components (2 files)
│   │       ├── 📁 City/               # Location selectors
│   │       │   ├── CityWidget.tsx
│   │       │   └── CityWidgetState.ts
│   │       ├── 📁 common/             # Reusable components
│   │       │   ├── 📁 Animation/      # Animation components (2 files)
│   │       │   ├── ClientComponent.tsx
│   │       │   ├── CustomSelect.tsx
│   │       │   └── ... (9 more directories)
│   │       ├── 📁 District/           # District components (2 files)
│   │       ├── 📁 Filter/             # Filter components (1 file + 2 dirs)
│   │       ├── 📁 Home/               # Home page components (2 dirs)
│   │       ├── 📁 partials/           # Layout partials (3 files)
│   │       │   ├── Header.tsx
│   │       │   ├── Footer.tsx
│   │       │   └── ... (1 more)
│   │       ├── 📁 Pns/                # Product/Service components (1 file + 2 dirs)
│   │       ├── 📁 section/            # Section components (2 files)
│   │       ├── 📁 Shop/               # Shop components (4 dirs)
│   │       ├── 📁 Slider/             # Slider components (2 files)
│   │       ├── 📁 Tracking/           # Tracking components (2 files)
│   │       ├── 📁 Ward/               # Ward components (1 file)
│   │       ├── BannerSlider.tsx       # Banner slider component
│   │       └── BannerSlider.css       # Banner slider styles
│   │
│   ├── 📁 domain/                      # 🏗️ DOMAIN LAYER (Business Logic)
│   │   ├── 📁 account/                # Account domain
│   │   │   └── IUserAddressRepository.ts
│   │   ├── 📁 appointment/            # Appointment domain
│   │   │   └── IAppointmentRepository.ts
│   │   ├── 📁 authentication/         # Authentication domain
│   │   │   ├── IOTPRepository.ts      # OTP repository interface
│   │   │   ├── IUserRepository.ts     # User repository interface
│   │   │   └── user.ts                # User entity
│   │   ├── 📁 conversation/           # Chat domain
│   │   │   └── IConversationRepository.ts
│   │   ├── 📁 initialization/         # Initialization domain
│   │   │   └── IInitializationRepository.ts
│   │   ├── 📁 location/               # Location domain
│   │   │   ├── ICityRepository.ts
│   │   │   ├── IDistrictRepository.ts
│   │   │   └── IWardRepository.ts
│   │   ├── 📁 order/                  # Order domain
│   │   │   └── IOrderRepository.ts
│   │   ├── 📁 product-service/        # Product/Service domain
│   │   │   ├── IPnsFilterRepository.ts
│   │   │   ├── IPnsImageRepository.ts
│   │   │   ├── IPnsRepository.ts
│   │   │   └── ... (3 more interfaces)
│   │   ├── 📁 promotion/              # Promotion domain
│   │   │   └── IPromotionRepository.ts
│   │   ├── 📁 shop/                   # Shop domain
│   │   │   └── IShopRepository.ts
│   │   └── 📁 slider/                 # Slider domain
│   │       ├── ISliderImageRepository.ts
│   │       └── ISliderRepository.ts
│   │
│   ├── 📁 infrastructure/              # 🔧 INFRASTRUCTURE LAYER
│   │   ├── 📁 account/                # Account repository implementations
│   │   │   └── ClientUserAddressRepository.ts
│   │   ├── 📁 appointment/            # Appointment implementations
│   │   │   └── ClientAppointmentRepository.ts
│   │   ├── 📁 authentication/         # Auth implementations
│   │   │   ├── ClientOTPRepository.ts
│   │   │   ├── ClientUserRepository.ts
│   │   │   └── UserRepository.ts
│   │   ├── 📁 conversation/           # Chat implementations
│   │   │   └── ClientConversationRepository.ts
│   │   ├── 📁 echo/                   # 📡 Laravel Echo setup
│   │   │   └── echo.ts                # Echo configuration
│   │   ├── 📁 http/                   # 🌐 HTTP clients
│   │   │   ├── AHttp.ts               # Abstract HTTP class
│   │   │   ├── HttpClient.ts          # Client-side HTTP
│   │   │   ├── HttpServer.ts          # Server-side HTTP
│   │   │   └── ... (1 more)
│   │   ├── 📁 ioc/                    # 🔗 Dependency Injection
│   │   │   ├── container.ts           # Inversify container (173 lines)
│   │   │   └── inversify.types.ts     # Type definitions (87 symbols)
│   │   ├── 📁 location/               # Location implementations
│   │   │   ├── ClientCityRepository.ts
│   │   │   ├── ClientDistrictRepository.ts
│   │   │   └── ClientWardRepository.ts
│   │   ├── 📁 order/                  # Order implementations
│   │   │   ├── BaseOrderRepository.ts
│   │   │   ├── ClientOrderRepository.ts
│   │   │   └── ServerOrderRepository.ts
│   │   ├── 📁 product-service/        # Product/Service implementations
│   │   │   ├── BasePnsRepository.ts
│   │   │   ├── ClientPnsFilterRepository.ts
│   │   │   ├── ClientPnsImageRepository.ts
│   │   │   └── ... (5 more)
│   │   ├── 📁 promotion/              # Promotion implementations
│   │   │   └── ClientPromotionRepository.ts
│   │   ├── 📁 shop/                   # Shop implementations
│   │   │   ├── BaseShopRepository.ts
│   │   │   ├── ClientShopRepository.ts
│   │   │   └── ServerShopRepository.ts
│   │   └── 📁 slider/                 # Slider implementations
│   │       ├── SliderImageRepository.ts
│   │       └── SliderRepository.ts
│   │
│   ├── 📁 shared/                      # 🔗 SHARED UTILITIES
│   │   ├── 📁 constants/              # Application constants
│   │   │   ├── colors.ts              # Color definitions
│   │   │   ├── gender.ts              # Gender constants
│   │   │   ├── message.ts             # Message constants
│   │   │   └── ... (2 more)
│   │   ├── 📁 contracts/              # Common interfaces
│   │   │   └── IUsecase.ts            # Base use case interface
│   │   ├── 📁 dtos/                   # Base DTOs
│   │   │   ├── BaseDTO.ts             # Base data transfer object
│   │   │   └── FormDataDTO.ts         # Form data DTO
│   │   ├── 📁 entities/               # Domain entities
│   │   │   ├── BaseEntity.ts          # Base entity class
│   │   │   ├── City.ts                # City entity
│   │   │   ├── Conversation.ts        # Chat conversation entity
│   │   │   └── ... (22+ entities)
│   │   ├── 📁 enums/                  # Enumerations
│   │   │   ├── AppStatus.ts           # Application status
│   │   │   ├── OpenTime.ts            # Opening time enum
│   │   │   ├── ProductServiceTypes.ts # Product/Service types
│   │   │   └── ... (1 more)
│   │   ├── 📁 events/                 # Event definitions
│   │   │   └── MessageEvents.ts       # Chat message events
│   │   ├── 📁 responses/              # Response wrappers
│   │   │   ├── BaseResponse.ts        # Base API response
│   │   │   ├── FlexibleResponse.ts    # Flexible response wrapper
│   │   │   ├── PaginationResponse.ts  # Paginated response
│   │   │   └── ... (1 more)
│   │   ├── 📁 routes/                 # Route definitions
│   │   │   └── web.ts                 # Web route constants
│   │   ├── 📁 types/                  # TypeScript types
│   │   │   ├── ApiResponse.ts         # API response types
│   │   │   └── ApiResponseCallback.ts # Response callback types
│   │   └── 📁 utils/                  # Utility functions
│   │       ├── CurrencyUtils.ts       # Currency formatting
│   │       ├── DateTimeUtils.ts       # Date/time utilities
│   │       ├── MaskUtils.ts           # Input masking
│   │       └── ... (3 more)
│   │
│   ├── 📁 global/                      # Global configurations
│   │   ├── fonts.ts                   # Font definitions
│   │   └── variables.ts               # Global variables
│   │
│   ├── 📁 hooks/                       # Custom React hooks
│   │   └── useAccountNavigation.ts    # Account navigation hook
│   │
│   ├── 📁 i18n/                        # 🌐 Internationalization
│   │   ├── 📁 locale/                 # Translation files
│   │   │   ├── en.json                # English translations
│   │   │   └── vi.json                # Vietnamese translations
│   │   └── request.ts                 # i18n configuration
│   │
│   ├── declarations.d.ts              # TypeScript declarations
│   ├── globals.css                    # Global CSS imports
│   └── README.md                      # Project documentation
│
├── 📄 Configuration Files
├── eslint.config.mjs                  # ESLint configuration
├── middleware.ts                      # Next.js middleware (i18n)
├── next.config.ts                     # Next.js configuration
├── package.json                       # Dependencies & scripts
├── package-lock.json                  # Lock file
├── postcss.config.mjs                 # PostCSS configuration
├── tsconfig.json                      # TypeScript configuration
└── README.md                          # Main documentation
```

## 📦 Dependencies

### Core Framework
```json
{
  "next": "15.3.3",                    // Next.js framework with App Router
  "react": "^19.0.0",                  // React 19 library
  "react-dom": "^19.0.0",              // React DOM rendering
  "typescript": "^5"                   // TypeScript for type safety
}
```

### Architecture & Dependency Injection
```json
{
  "inversify": "^7.5.2",               // IoC container for dependency injection
  "reflect-metadata": "^0.2.2",        // Metadata reflection for decorators
  "class-transformer": "^0.5.1"        // Object transformation and serialization
}
```

### UI & Styling
```json
{
  "@mui/material": "^7.1.2",           // Material-UI components
  "@mui/icons-material": "^7.1.2",     // Material-UI icon library
  "@emotion/react": "^11.14.0",        // Emotion CSS-in-JS runtime
  "@emotion/styled": "^11.14.0",       // Styled components with Emotion
  "tailwindcss": "^4",                 // Utility-first CSS framework
  "@hugeicons/react": "^1.0.5",        // Huge Icons React library
  "lucide-react": "^0.522.0",          // Lucide icon library
  "framer-motion": "^12.23.12"         // Animation and gesture library
}
```

### State Management & Forms
```json
{
  "zustand": "^5.0.5",                 // Lightweight state management
  "react-hook-form": "^7.60.0",        // Performant form library
  "@hookform/resolvers": "^5.1.1",     // Form validation resolvers
  "zod": "^4.0.5"                      // TypeScript-first schema validation
}
```

### Internationalization
```json
{
  "next-intl": "^4.3.4"                // Next.js internationalization solution
}
```

### Real-time Communication
```json
{
  "laravel-echo": "^2.1.6",            // Laravel Echo WebSocket client
  "pusher-js": "^8.4.0"                // Pusher WebSocket service
}
```

### HTTP & Data Management
```json
{
  "axios": "^1.10.0",                  // Promise-based HTTP client
  "camelcase-keys": "^9.1.3"           // Convert object keys to camelCase
}
```

### UI Components & Utilities
```json
{
  "swiper": "^11.2.10",                // Touch slider component
  "react-datepicker": "^8.4.0",        // Date picker component
  "react-infinite-scroll-component": "^6.1.0", // Infinite scroll
  "react-toastify": "^11.0.5",         // Toast notification system
  "emoji-picker-react": "^4.13.2",     // Emoji picker component
  "date-fns": "^4.1.0"                 // Modern date utility library
}
```

### Development Dependencies
```json
{
  "@types/node": "^20",                // Node.js type definitions
  "@types/react": "^19.1.8",          // React type definitions
  "@types/react-dom": "^19",           // React DOM type definitions
  "@types/pusher-js": "^4.2.2",        // Pusher type definitions
  "eslint": "^9",                      // JavaScript/TypeScript linter
  "eslint-config-next": "15.3.3"       // Next.js ESLint configuration
}
```

## ⚙️ Setup Instructions

### 1. Project Initialization
```bash
# Create Next.js project with TypeScript and TailwindCSS
npx create-next-app@latest beauty-web --typescript --tailwind --eslint --app --src-dir

# Navigate to project directory
cd beauty-web
```

### 2. Install Dependencies
```bash
# Install all production dependencies
npm install inversify reflect-metadata class-transformer \
  @mui/material @mui/icons-material @emotion/react @emotion/styled \
  @hugeicons/react lucide-react framer-motion \
  zustand react-hook-form @hookform/resolvers zod \
  next-intl laravel-echo pusher-js axios camelcase-keys \
  swiper react-datepicker react-infinite-scroll-component \
  react-toastify emoji-picker-react date-fns

# Install development dependencies
npm install --save-dev @types/pusher-js @types/react-infinite-scroll-component
```

### 3. Environment Configuration
Create `.env.local` file:
```env
# API Configuration
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
NEXT_PUBLIC_API_USERNAME=your-api-username
NEXT_PUBLIC_API_PASSWORD=your-api-password

# Real-time Communication
NEXT_PUBLIC_PUSHER_APP_KEY=your-pusher-app-key
NEXT_PUBLIC_PUSHER_CLUSTER=your-pusher-cluster

# Application Settings
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 📋 Configuration Files

### TypeScript Configuration (`tsconfig.json`)
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{"name": "next"}],
    "paths": {"@/*": ["./src/*"]}
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### Next.js Configuration (`next.config.ts`)
```typescript
import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  reactStrictMode: false,
  eslint: { ignoreDuringBuilds: true },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'your-api-domain.com',
        port: '',
        pathname: '/**',
      }
    ],
  },
};

export default withNextIntl(nextConfig);
```

### Internationalization Middleware (`middleware.ts`)
```typescript
import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['vi', 'en'],
  defaultLocale: 'vi',
  localePrefix: 'always'
});

export const config = {
  matcher: ['/', '/(vi|en)/:path*']
};
```

### PostCSS Configuration (`postcss.config.mjs`)
```javascript
const config = {
  plugins: ["@tailwindcss/postcss"],
};

export default config;
```

### Package.json Scripts
```json
{
  "scripts": {
    "dev": "next dev --turbopack",     // Development with Turbopack
    "build": "next build",             // Production build
    "start": "next start",             // Production server
    "lint": "next lint"                // ESLint checking
  }
}
```

## 🛠️ Development Guidelines

### Clean Architecture Implementation

#### 1. Domain Layer
- **Entities**: Business objects with identity
- **Repository Interfaces**: Abstract data access contracts
- **Value Objects**: Immutable objects without identity

```typescript
// Example: User Entity
export default class User extends BaseEntity {
    name?: string;
    email?: string;
    phoneNumber?: string;
    // ... other properties
}

// Example: Repository Interface
export default interface IUserRepository {
    findById(id: number): Promise<User | null>;
    save(user: User): Promise<User>;
    delete(id: number): Promise<void>;
}
```

#### 2. Application Layer
- **Use Cases**: Encapsulate business logic
- **DTOs**: Data transfer objects for boundaries
- **Application Services**: Coordinate use cases

```typescript
// Example: Use Case
export default class GetUserProfileUsecase implements IUsecase<string, FlexibleResponse<User>> {
    constructor(
        @inject(TYPES.ClientUserRepository) 
        private userRepository: IUserRepository
    ) {}

    async execute(token: string): Promise<FlexibleResponse<User>> {
        // Business logic implementation
    }
}
```

#### 3. Infrastructure Layer
- **Repository Implementations**: Concrete data access
- **HTTP Clients**: External service communication
- **Database Adapters**: Data persistence

```typescript
// Example: Repository Implementation
@injectable()
export default class ClientUserRepository implements IUserRepository {
    constructor(
        @inject(TYPES.HttpClient) 
        private http: HttpClient
    ) {}

    async findById(id: number): Promise<User | null> {
        // HTTP implementation
    }
}
```

#### 4. Presentation Layer
- **React Components**: UI presentation
- **State Management**: Application state
- **Event Handlers**: User interactions

### Dependency Injection Setup

#### Container Configuration (`src/infrastructure/ioc/container.ts`)
```typescript
import "reflect-metadata";
import { Container } from "inversify";
import TYPES from "./inversify.types";

const container = new Container();

// Repository bindings
container.bind<IUserRepository>(TYPES.ClientUserRepository)
  .to(ClientUserRepository).inSingletonScope();

// Use case bindings
container.bind<GetUserProfileUsecase>(TYPES.GetUserProfileUsecase)
  .to(GetUserProfileUsecase).inSingletonScope();

export default container;
```

#### Type Definitions (`src/infrastructure/ioc/inversify.types.ts`)
```typescript
const TYPES = {
    // Repositories
    ClientUserRepository: Symbol.for("ClientUserRepository"),
    
    // Use Cases
    GetUserProfileUsecase: Symbol.for("GetUserProfileUsecase"),
    
    // HTTP Clients
    HttpClient: Symbol.for("HttpClient"),
};

export default TYPES;
```

### State Management with Zustand

```typescript
// Example: Zustand Store
interface AuthState {
  user: User | null;
  token: string | null;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
}

const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
}));
```

### Internationalization Usage

```typescript
// Component with translations
import { useTranslations } from 'next-intl';

export default function MyComponent() {
  const t = useTranslations('common');
  
  return (
    <div>
      <h1>{t('welcome')}</h1>
      <p>{t('description')}</p>
    </div>
  );
}
```

### Real-time Chat Implementation

```typescript
// Echo Configuration
import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

const echo = new Echo({
  broadcaster: 'pusher',
  key: process.env.NEXT_PUBLIC_PUSHER_APP_KEY,
  cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER,
  client: Pusher,
});

// Listen to channel
echo.channel('chat')
  .listen('MessageSent', (e: any) => {
    // Handle incoming message
  });
```

## 🎯 Key Features

### ✅ Implemented Features

1. **🔐 Authentication System**
   - Phone-based registration/login
   - OTP verification
   - JWT token management
   - Profile management

2. **📅 Booking System**
   - Service/product booking
   - Appointment scheduling
   - Time slot management
   - Booking confirmation

3. **💬 Real-time Chat**
   - One-on-one messaging
   - Message history
   - Typing indicators
   - Real-time notifications

4. **🏪 Shop Management**
   - Shop listings
   - Shop details
   - Service/product catalogs
   - Shop filtering

5. **📦 Order Management**
   - Order creation
   - Order tracking
   - Order history
   - Order status updates

6. **🌐 Internationalization**
   - Vietnamese (default)
   - English support
   - Route-based locale switching

7. **📱 Responsive Design**
   - Mobile-first approach
   - TailwindCSS utilities
   - Material-UI components

### 🚀 Getting Started

```bash
# Clone and setup
git clone <repository-url>
cd beauty-web

# Install dependencies
npm install

# Setup environment
cp .env.example .env.local
# Edit .env.local with your configuration

# Start development server
npm run dev

# Open browser
open http://localhost:3000
```

### 📝 Development Workflow

1. **Feature Development**
   - Create domain entities and interfaces
   - Implement use cases in application layer
   - Create repository implementations
   - Build UI components
   - Wire up with dependency injection

2. **Testing Strategy**
   - Unit tests for use cases
   - Integration tests for repositories
   - Component tests for UI
   - E2E tests for critical flows

3. **Code Organization**
   - Follow Clean Architecture layers
   - Use dependency injection
   - Implement repository pattern
   - Separate concerns properly

### 🎨 UI Component Structure

```
components/ui/
├── common/           # Reusable components
├── partials/         # Layout components (Header, Footer)
├── [Feature]/        # Feature-specific components
│   ├── [Component].tsx
│   └── index.ts
└── [Component].tsx   # Standalone components
```

### 📊 State Management Pattern

```
stores/
├── [feature]/        # Feature-specific stores
│   ├── [Feature]Store.ts
│   └── use[Feature].ts
└── global/           # Global application state
```

---

## 📞 Support

For questions or issues with this project structure:

1. Check the documentation in each layer
2. Review the dependency injection setup
3. Examine existing use cases and repositories
4. Follow the Clean Architecture principles

This structure provides a solid foundation for building scalable, maintainable web applications with modern React and TypeScript technologies.
