# Veridia Hiring Platform

A modern, beautiful hiring platform built with React, TypeScript, and TailwindCSS.

## Features

- 🎨 Beautiful glassmorphic UI design
- 📱 Fully responsive layout
- ✨ Animated backgrounds and transitions
- 👥 Separate candidate and admin dashboards
- 📝 Job application form with validation
- 🔍 Real-time application search and filtering
- 📊 Application status tracking

## Tech Stack

- **React 18** - Modern UI library
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Lucide React** - Beautiful icon library

## Getting Started

### Installation

Dependencies are already installed. If you need to reinstall:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
VeridiaIO/
├── src/
│   ├── App.tsx                    # Main app component
│   ├── main.tsx                   # App entry point
│   ├── index.css                  # Global styles + Tailwind
│   └── VeridiaHiringPlatform.tsx  # Main platform component
├── index.html                     # HTML template
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config
├── vite.config.ts                 # Vite config
└── tailwind.config.js             # Tailwind config
```

## Available Views

1. **Landing Page** - Marketing page with glassmorphic design
2. **Login** - Authentication for candidates and admins
3. **Register** - New user registration
4. **Application Form** - Job application submission
5. **Candidate Dashboard** - Track applications and manage profile
6. **Admin Dashboard** - Review and manage all applications

## License

Private - All rights reserved
