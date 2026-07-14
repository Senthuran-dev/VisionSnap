# VisionSnap

<p align="center">
  <em>AI-Powered Image Classification Web Application</em><br/>
  <em>A full-stack deep learning platform for real-time computer vision inference</em>
</p>

<p align="center">
  <img alt="Python" src="https://img.shields.io/badge/Python-3.8+-3776AB?style=for-the-badge&logo=python&logoColor=white"/>
  <img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-0.111-009688?style=for-the-badge&logo=fastapi&logoColor=white"/>
  <img alt="TensorFlow" src="https://img.shields.io/badge/TensorFlow-2.16-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white"/>
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black"/>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white"/>
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8.1-646CFF?style=for-the-badge&logo=vite&logoColor=white"/>
  <img alt="TailwindCSS" src="https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white"/>
</p>

---

VisionSnap is a modern, full-stack computer vision application that allows users to interactively use Deep Learning models from their browser. It features two primary capabilities:

1. **🐱🐶 Cat vs Dog Classifier**: Upload any image (JPG, PNG, WebP  up to 10 MB) and get instant classification with confidence scores and probability breakdown. Powered by a **MobileNetV2** transfer learning model fine-tuned on the Kaggle Cats & Dogs dataset (80.0% validation accuracy).

2. **✏️ Digit Recognizer**: Draw digits 0–9 on an interactive HTML5 Canvas (with touch support) and receive instant Top-3 predictions with confidence bars. Powered by a **Custom CNN (2 Conv2D + Dropout)** trained on MNIST (98.8% test accuracy).

## 🏗️ Architecture

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | React 19, TypeScript 6.0, Vite 8.1, Tailwind CSS 4.3 | Responsive SPA with Material Design 3 aesthetics |
| **Backend** | FastAPI 0.111, Uvicorn 0.30 | High-performance REST API for model inference |
| **ML Models** | TensorFlow 2.16 / Keras | Pre-trained `.keras` model files loaded at startup |
| **Deployment** | Vercel (frontend) + Render (backend) | Production hosting |

## 🚀 Getting Started

### Prerequisites
- [Git LFS](https://git-lfs.github.com/)  **required** for downloading model files (`.keras`)
- [Node.js](https://nodejs.org/) (v18+ recommended)  for the frontend
- [Python 3.8+](https://www.python.org/)  for the backend

### Clone the Repository

Because the ML models are stored in Git LFS, you must have LFS installed *before* cloning.

```bash
git lfs install
git clone https://github.com/Senthuran-dev/VisionSnap.git
cd VisionSnap
git lfs pull
```

### 1. Run the Backend (FastAPI)

The backend loads the TensorFlow models and exposes the prediction endpoints.

```bash
cd backend
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\Activate.ps1
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
```

Create a `.env` file (or copy from `.env.example`):
```env
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
```

Start the server:
```bash
uvicorn main:app --reload --port 8001
```

The API will be available at `http://127.0.0.1:8001` with interactive docs at `http://127.0.0.1:8001/docs`.

*(See [`backend/README.md`](backend/README.md) for more details)*

### 2. Run the Frontend (React/Vite)

Open a **new terminal window**:

```bash
cd frontend
npm install
```

Create a `.env` file (or copy from `.env.example`):
```env
VITE_API_URL=http://localhost:8001
```

Start the development server:
```bash
npm run dev
```

*(See [`frontend/README.md`](frontend/README.md) for more details)*

Open `http://localhost:5173` in your browser and start classifying!

---

## 📂 Project Structure

```
VisionSnap/
├── README.md                         # This file
├── PROJECT_REPORT.md                 # Extended project documentation & report
├── Image_Recognition.ipynb           # Original Jupyter notebook (training pipeline)
├── .gitattributes                    # Git LFS tracking rules (*.keras)
├── .gitignore                        # Git ignore rules
│
├── backend/                          # FastAPI Backend
│   ├── main.py                       # App entry point (routes, middleware, preprocessing)
│   ├── requirements.txt              # Python dependencies (pinned versions)
│   ├── .env.example                  # Environment variable template
│   ├── README.md                     # Backend-specific documentation
│   └── models/                       # Pre-trained ML model files (Git LFS)
│       ├── mnist_model.keras         # Custom CNN for digit recognition (~0.9 MB)
│       └── mobilenet_cats_dogs.keras # MobileNetV2 for cat/dog (~10.3 MB)
│
└── frontend/                         # React Frontend
    ├── index.html                    # HTML shell (Google Fonts, Material Symbols)
    ├── package.json                  # NPM dependencies & scripts
    ├── vite.config.ts                # Vite config (React + Tailwind CSS v4 plugins)
    ├── tailwind.config.js            # Tailwind CSS design tokens (MD3 color system)
    ├── tsconfig.json                 # TypeScript root config (project references)
    ├── tsconfig.app.json             # TypeScript app config (ES2023, React JSX)
    ├── tsconfig.node.json            # TypeScript node config (NodeNext module)
    ├── .oxlintrc.json                # OxLint configuration (React + TypeScript plugins)
    ├── .env.example                  # Environment variable template
    ├── README.md                     # Frontend-specific documentation
    ├── public/                       # Static assets
    │   └── favicon.svg               # Browser tab icon
    └── src/                          # Application source code
        ├── main.tsx                  # React DOM entry (StrictMode)
        ├── App.tsx                   # Root component (BrowserRouter + Routes)
        ├── index.css                 # Tailwind CSS entry (@import "tailwindcss")
        ├── components/               # 7 reusable UI components
        ├── pages/                    # 4 route-level page components
        ├── services/                 # API communication layer (Axios)
        └── types/                    # TypeScript type definitions
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Health check |
| `POST` | `/predict/catdog` | Classify cat vs dog (multipart image upload) |
| `POST` | `/predict/digit` | Recognize handwritten digit (multipart image upload) |

## 🌐 Environment Variables

| Variable | Location | Purpose |
|---|---|---|
| `VITE_API_URL` | `frontend/.env` | Backend API base URL |
| `ALLOWED_ORIGINS` | `backend/.env` | Comma-separated CORS allowed origins |

---

## 🔬 Background (Original Project)

This repository originated as an educational **Image Recognition Pipeline** demonstrating the evolution of a computer vision system  from basic digit recognition to sophisticated image classification using state-of-the-art architectures. The original Jupyter Notebook (`Image_Recognition.ipynb`) is in the root directory.

**Original Objectives:**
- Master Image Preprocessing
- Build CNNs from Scratch
- Leverage Transfer Learning
- Optimize Model Performance
