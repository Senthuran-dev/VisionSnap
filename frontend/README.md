# VisionSnap Frontend

This directory contains the user interface for the VisionSnap application. It is built with a modern web stack designed for performance and excellent developer experience.

## 🛠️ Tech Stack
- **React 18**: UI Library
- **TypeScript**: Static typing for robustness
- **Vite**: Next-generation frontend tooling and bundler
- **Tailwind CSS**: Utility-first CSS framework for rapid UI styling
- **React Router Dom**: Client-side routing
- **Axios**: HTTP client for communicating with the backend API

## 🚀 Development Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Ensure you have an `.env` file in this directory that points to the backend API:
   ```env
   VITE_API_URL=http://localhost:8001
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   This will start the Vite dev server, typically accessible at `http://localhost:5173`.

## 📦 Build for Production
To build the optimized static files for deployment:
```bash
npm run build
```
The compiled assets will be placed in the `dist/` directory.
