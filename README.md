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

<p align="center">
  <a href="https://github.com/Senthuran-dev/VisionSnap/actions/workflows/ci.yml">
    <img src="https://github.com/Senthuran-dev/VisionSnap/actions/workflows/ci.yml/badge.svg" alt="CI Status" />
  </a>
</p>

---

VisionSnap is a modern, full-stack computer vision application that allows users to interactively use Deep Learning models from their browser. It features two primary capabilities:

1. **🖼️ Image Classifier**: Upload any image (JPG, PNG, WebP  up to 10 MB) and get instant classification with confidence scores and probability breakdown. Powered by **MobileNetV2** (ImageNet weights, **90.1% Top-5 Accuracy**).

2. **✏️ Character Recognizer**: Draw digits 0–9 or letters A-Z on an interactive HTML5 Canvas (with touch support) and receive instant Top-3 predictions with confidence bars. Powered by **Custom CNNs** trained on MNIST (**98.8% Accuracy**) and EMNIST.

3. **🚗 CIFAR-10 Classifier**: Upload 32x32 RGB images of everyday objects (airplanes, cars, birds, cats, deer, dogs, frogs, horses, ships, trucks) and classify them using a **Custom VGG-style CNN** trained on the CIFAR-10 dataset.

## 🏗️ Architecture

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | React 19, TypeScript 6.0, Vite 8.1, Tailwind CSS 4.3 | Responsive SPA with Material Design 3 aesthetics |
| **Backend** | FastAPI 0.111, Uvicorn 0.30 | High-performance REST API for model inference |
| **ML Models** | TensorFlow Lite (`tflite-runtime`) | Highly optimized `.tflite` model files loaded at startup |
| **Deployment** | Vercel (frontend) + Render (backend) | Production hosting |

### ⚡ Architecture Optimization: TensorFlow Lite (TFLite)
Initially, deploying the full TensorFlow library (600MB+) to serve `.keras` models caused Out-Of-Memory (OOM) crashes and slow builds on constrained free-tier servers. To solve this, the trained `.keras` models were exported to the highly optimized `.tflite` format, and the backend was rewritten to use the lightweight `tflite-runtime`. This reduced the deployment size to under 50MB, dropped memory consumption by over 80%, and yielded near-instant cold starts with zero accuracy loss (**sub-second inference time**).

**The Optimization Results:**
- **MobileNetV2**: ~13.3 MB
- **CIFAR-10 CNN**: ~5.3 MB
- **Digit / Letter CNNs**: ~0.86 MB each

**Training vs Inference:**
- **Training Phase:** Always done using full TensorFlow (`.keras`) on a powerful machine to calculate gradients and update weights.
- **Inference Phase:** Deployed using TensorFlow Lite (`.tflite`) on the web server, which only keeps the bare minimum math required to run predictions.

### 🧠 Model Architecture Comparison

#### 1. The "Universal" Image Classifier (MobileNetV2)
- **How it was built (Methodology):** Transfer Learning. It is not train this from scratch. Google trained it on 1.2 million images, and you just downloaded its pre-trained "brain" (weights).
- **Architecture:** Extremely complex and deep. It uses advanced techniques like "Inverted Residual Blocks" to be highly accurate but small enough to run on mobile phones.
- **Input / Output:** Takes in high-resolution 224x224 RGB (Color) images. It outputs probabilities for 1,000 different everyday objects (dogs, cars, coffee mugs, etc.).

#### 2. The CIFAR-10 CNN
- **How it was built (Methodology):** Trained entirely from scratch using 50,000 training images and 10,000 test images. It utilizes `ImageDataGenerator` for data augmentation (rotation, shifting, flipping) to improve generalization.
- **Architecture:** A custom VGG-style Convolutional Neural Network (CNN). It is a classic deep learning architecture stacking Convolutional layers with `padding='same'`, Max Pooling layers, and Dropout layers. It uses advanced callbacks like `EarlyStopping` and `ReduceLROnPlateau`.
- **Input / Output:** Takes in tiny 32x32 RGB (Color) images. It classifies exactly 10 specific objects (Airplane, Car, Bird, Cat, Deer, Dog, Frog, Horse, Ship, Truck).

#### 3. The Character Recognizer (MNIST / EMNIST)
- **How it was built (Methodology):** Trained entirely from scratch. The digit model was trained on MNIST, and the letter model was trained on the EMNIST dataset (using a custom orientation fix during training).
- **Architecture:** A lightweight Custom CNN. Recognizing characters is an easy task for AI, so this model only needs 2 Convolutional layers to achieve **98.8% accuracy on digits** and **~95%+ on letters**. At under 1 Megabyte, it's the smallest and fastest model in the app!
- **Input / Output:** Takes in 28x28 Grayscale images (auto-inverted by the backend based on border pixels to ensure white-on-black consistency). It outputs probabilities for exactly 10 digits (0-9) or 26 letters (A-Z).

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)  for the frontend
- [Python 3.9–3.12](https://www.python.org/)  for the backend (Recommended: Python 3.11)

### Clone the Repository

```bash
git clone https://github.com/Senthuran-dev/VisionSnap.git
cd VisionSnap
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
├── Image_Recognition.ipynb           # Original Jupyter notebook (training pipeline)
├── .gitattributes                    # Git LFS tracking rules (*.tflite)
├── .gitignore                        # Git ignore rules
├── render.yaml                       # Render deployment configuration
│
├── backend/                          # FastAPI Backend
│   ├── train_cifar10.py              # Script to train CIFAR-10 model from scratch
│   ├── train_emnist.py               # Script to train EMNIST model from scratch
│   ├── convert_models.py             # Script to convert .keras to .tflite
│   ├── main.py                       # App entry point (routes, middleware, preprocessing)
│   ├── requirements.txt              # Python dependencies (pinned versions)
│   ├── .env.example                  # Environment variable template
│   ├── README.md                     # Backend-specific documentation
│   └── models/                       # Pre-trained ML model files (Git LFS)
│       ├── mobilenet_v2.tflite       # MobileNetV2 for Image Classifier (~13 MB)
│       ├── mnist_model.tflite        # Custom CNN for digit recognition (~0.8 MB)
│       ├── emnist_model.tflite       # Custom CNN for letter recognition (~0.8 MB)
│       ├── cifar10_model.tflite      # Custom VGG-style CNN for CIFAR-10 (~5.3 MB)
│       └── imagenet_labels.txt       # Labels for MobileNetV2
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
        ├── components/               # 8 reusable UI components
        ├── pages/                    # 5 route-level page components (e.g. Character Recognizer, CIFAR-10)
        ├── services/                 # API communication layer (Axios)
        └── types/                    # TypeScript type definitions
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Health check |
| `POST` | `/predict/image` | Image classification (multipart image upload) |
| `POST` | `/predict/digit` | Recognize handwritten digit (multipart image upload) |
| `POST` | `/predict/letter` | Recognize handwritten letter (multipart image upload) |
| `POST` | `/predict/cifar` | CIFAR-10 object classification (multipart image upload) |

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
