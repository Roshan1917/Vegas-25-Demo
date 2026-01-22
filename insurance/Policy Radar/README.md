# Policy Radar

A Next.js 15 application built with TypeScript, Tailwind CSS, and shadcn/ui components for policy analysis and management.

## 🚀 Quick Start

### Prerequisites

- **Node.js** (version 18.17 or later)
- **pnpm** (recommended) or npm/yarn

### Installation

1. **Clone the repository** (if not already done):
   ```bash
   git clone https://github.com/nithin-17102004/policy-radar.git
   cd policy-radar
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   # or
   npm install
   # or
   yarn install
   ```

3. **Start the development server**:
   ```bash
   pnpm dev
   # or
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Available Scripts

- `pnpm dev` - Start the development server
- `pnpm build` - Build the application for production
- `pnpm start` - Start the production server
- `pnpm lint` - Run ESLint for code quality checks

## 📁 Project Structure

```
Policy Radar/
├── app/                    # Next.js 15 App Router pages
│   ├── audit-results/     # Audit results page
│   ├── extract-ai/        # AI extraction page
│   ├── finding-detail/    # Finding detail page
│   ├── report-export/     # Report export page
│   ├── upload-preview/    # Upload preview page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── audit-results-page.tsx
│   ├── extract-ai-page.tsx
│   ├── finding-detail-page.tsx
│   ├── landing-page.tsx
│   ├── navigation-stepper.tsx
│   ├── report-export-page.tsx
│   └── upload-preview-page.tsx
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── public/               # Static assets
└── styles/               # Additional stylesheets
```

## 🎨 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (Radix UI + Tailwind)
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod validation
- **Analytics**: Vercel Analytics

## 🔧 Configuration

### Tailwind CSS
The project uses Tailwind CSS v4 with a custom configuration in `tailwind.config.js`. The configuration includes:
- Custom color scheme with CSS variables
- Dark mode support
- Custom animations and keyframes
- Responsive design utilities

### TypeScript
TypeScript is configured with strict mode enabled. The configuration includes:
- Path aliases (`@/*` for root directory)
- Next.js specific plugins
- Modern ES6+ target

### Next.js
The Next.js configuration includes:
- ESLint and TypeScript errors ignored during builds (for development)
- Unoptimized images (for static export compatibility)
- Analytics integration

## 🚀 Deployment

### Build for Production
```bash
pnpm build
```

### Start Production Server
```bash
pnpm start
```

### Static Export (if needed)
The project is configured for static export. To build a static version:
```bash
pnpm build
```

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**:
   ```bash
   pnpm dev --port 3001
   ```

2. **Dependencies issues**:
   ```bash
   rm -rf node_modules pnpm-lock.yaml
   pnpm install
   ```

3. **TypeScript errors**:
   The project is configured to ignore TypeScript errors during build for development purposes. For production, consider fixing these errors.

### Peer Dependency Warnings
You may see warnings about React 19 peer dependencies. These are warnings only and won't prevent the application from running.

## 📝 Development Notes

- The project uses the new Next.js 15 App Router
- All UI components are built with shadcn/ui
- The design system follows a consistent color scheme with dark mode support
- Components are organized by feature and functionality
- Custom hooks are available in the `hooks/` directory

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is private and proprietary.
