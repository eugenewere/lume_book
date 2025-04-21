# Modern React TypeScript SEO Project

A modern React TypeScript project optimized for SEO with Tailwind CSS and essential utilities.

## Features

- ⚡️ Fast development with [Vite](https://vitejs.dev/)
- 🔑 Type safety with [TypeScript](https://www.typescriptlang.org/)
- 🎨 Styling with [Tailwind CSS](https://tailwindcss.com/)
- 🧩 State management with [Redux Toolkit](https://redux-toolkit.js.org/)
- 🔄 Routing with [React Router](https://reactrouter.com/)
- 🌐 Internationalization with [i18next](https://www.i18next.com/)
- 🔍 SEO optimization with [React Helmet Async](https://github.com/staylor/react-helmet-async)
- 📋 Form handling with [React Hook Form](https://react-hook-form.com/) and [Zod](https://github.com/colinhacks/zod)
- 🔐 Authentication framework with protected routes
- 📊 Performance monitoring with Web Vitals
- 🔄 Error handling with Error Boundaries
- 🖼️ Optimized image component with responsive handling
- 🌙 Dark mode support

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

### Build

Build for production:

```bash
npm run build
```

### Testing

Run tests:

```bash
npm test
```

## Project Structure

```
├── public/              # Static files
├── src/
│   ├── assets/          # Assets (images, fonts, etc.)
│   ├── components/      # React components
│   │   ├── ui/          # UI components
│   │   ├── layout/      # Layout components
│   │   ├── features/    # Feature-specific components
│   │   ├── forms/       # Form components
│   │   └── seo/         # SEO-related components
│   ├── context/         # React context providers
│   ├── constants/       # Application constants
│   ├── hooks/           # Custom React hooks
│   ├── i18n/            # Internationalization
│   ├── pages/           # Page components
│   ├── services/        # API services
│   ├── store/           # Redux store
│   │   ├── feature/     # Feature slices
│   │   │   ├── feature.actions.ts
│   │   │   ├── feature.reducer.ts
│   │   │   ├── feature.selectors.ts
│   │   │   └── feature.state.ts
│   ├── types/           # TypeScript type definitions
│   └── utils/           # Utility functions
├── .env.development     # Development environment variables
├── .env.production      # Production environment variables
├── index.html           # HTML entry point
├── tailwind.config.js   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
└── vite.config.ts       # Vite configuration
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Setup Note

The project includes a modern React TypeScript structure with all the requested features. However, there might be an initial configuration issue with Tailwind CSS due to version compatibility.

To fully initialize Tailwind CSS after cloning:

1. Remove the current Tailwind packages:

```bash
npm uninstall tailwindcss postcss autoprefixer @tailwindcss/postcss
```

2. Install the compatible versions:

```bash
npm install -D tailwindcss@latest postcss@latest autoprefixer@latest --legacy-peer-deps
```

3. Initialize Tailwind (creates tailwind.config.js and postcss.config.js):

```bash
npx tailwindcss init -p
```

4. Update your tailwind.config.js with the project's custom configuration.

5. Uncomment the Tailwind directives in src/index.css.
