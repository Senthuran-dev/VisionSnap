# VisionSnap Frontend

This directory contains the user interface for the VisionSnap application. It is built with a modern web stack designed for performance, type safety, and an excellent developer experience.

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React** | 19.2.7 | UI component library |
| **TypeScript** | 6.0.2 | Static type safety |
| **Vite** | 8.1.1 | Build tool & dev server (HMR) |
| **Tailwind CSS** | 4.3.2 | Utility-first CSS framework (v4 with Vite plugin) |
| **React Router DOM** | 7.18.1 | Client-side routing (SPA navigation) |
| **Axios** | 1.18.1 | HTTP client for API communication |
| **react-dropzone** | 15.0.0 | File drag-and-drop upload |
| **OxLint** | 1.71.0 | Fast JavaScript/TypeScript linter |
| **@vitejs/plugin-react** | 6.0.3 | Vite React support (Fast Refresh) |

## 🎨 Key Features
- **Material Design 3** inspired color system and typography
- **Glassmorphic navbar** with backdrop blur and active link highlighting
- **Responsive layout**  mobile, tablet, and desktop
- **5 pages**: Home, Image Classifier, Character Recognizer, CIFAR-10 CNN, About
- **8 reusable components**: Navbar, Footer, UploadZone, DrawingCanvas, ImageResult, DigitResult, Cifar10Result, ConfidenceBar
- **Interactive canvas** with mouse and touch support for character drawing
- **Drag-and-drop** image upload with file validation (type, size)

## 📂 Source Structure

```
src/
├── main.tsx                  # React DOM entry (StrictMode)
├── App.tsx                   # Root component (BrowserRouter + Routes)
├── index.css                 # Tailwind CSS entry (@import "tailwindcss")
│
├── components/               # Reusable UI components
│   ├── Navbar.tsx            # Fixed top nav (desktop + mobile hamburger menu)
│   ├── Footer.tsx            # Site footer with branding and links
│   ├── UploadZone.tsx        # Drag-and-drop image upload (react-dropzone)
│   ├── DrawingCanvas.tsx     # HTML5 Canvas for digit drawing (mouse + touch)
│   ├── ImageResult.tsx       # Image prediction display with confidence bars
│   ├── DigitResult.tsx       # Character prediction with Top-3 breakdown
│   ├── Cifar10Result.tsx     # CIFAR-10 prediction display
│   └── ConfidenceBar.tsx     # Reusable animated progress bar
│
├── pages/                    # Route-level page components
│   ├── Home.tsx              # Landing page (hero, model cards, quick stats)
│   ├── ImageClassifier.tsx   # Image upload + classification flow
│   ├── DigitRecognizer.tsx   # Canvas drawing + character recognition flow
│   ├── Cifar10.tsx           # CIFAR-10 upload + classification flow
│   └── About.tsx             # Models, training pipeline, tech stack details
│
├── services/                 # API communication layer
│   └── api.ts                # Axios instance + API calls (classifyImage, classifyDigit, classifyCifar, etc)
│
└── types/                    # TypeScript type definitions
    └── index.ts              # Result type interfaces (ImageResultType, CifarResultType, etc)
```

## 🚀 Development Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Copy `.env.example` to `.env` (or create one):
   ```env
   VITE_API_URL=http://localhost:8001
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   The Vite dev server will start at `http://localhost:5173` with hot module replacement.

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check with `tsc` then build optimized static files to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run OxLint (React + TypeScript rules) |

## 🎨 Design System (Tailwind CSS v4)

The design tokens are defined in [`tailwind.config.js`](tailwind.config.js) and use a **Material Design 3** color palette:

| Token | Hex | Usage |
|---|---|---|
| `primary` | `#4648D4` | Primary actions, buttons, links |
| `secondary` | `#006591` | Secondary actions, digit recognizer accent |
| `tertiary` | `#904900` | Tertiary highlights |
| `surface` | `#FCF8FF` | Page backgrounds |
| `on-surface` | `#1B1B23` | Text on surface |
| `error` | `#BA1A1A` | Error states |
| `success` | `#059669` | Success states |
| `warning` | `#D97706` | Warning states |

**Typography**: Google Fonts [Inter](https://fonts.google.com/specimen/Inter) (weights 400–700) with a structured scale from `display-lg` (48px) to `label-sm` (12px).

**Tailwind CSS v4 Notes**: This project uses Tailwind CSS v4 which integrates via the `@tailwindcss/vite` plugin (no separate `postcss.config.js` needed). The CSS entry point uses `@import "tailwindcss"` and `@config "../tailwind.config.js"` directives.
