<p align="center">
  <strong>🔬 VisionSnap - Project Report</strong>
</p>

<h1 align="center">VisionSnap</h1>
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

## 📋 Table of Contents

- [1. Executive Summary](#1-executive-summary)
- [2. Key Features](#2-key-features)
- [3. Technology Stack](#3-technology-stack)
- [4. System Architecture](#4-system-architecture)
- [5. Machine Learning Models](#5-machine-learning-models)
- [6. API Reference](#6-api-reference)
- [7. Frontend Architecture](#7-frontend-architecture)
- [8. Design System](#8-design-system)
- [9. Project File Structure](#9-project-file-structure)
- [10. Data Flow & Sequence Diagrams](#10-data-flow--sequence-diagrams)
- [11. Training Pipeline](#11-training-pipeline)
- [12. Deployment Architecture](#12-deployment-architecture)
- [13. Performance Metrics](#13-performance-metrics)
- [14. Future Roadmap](#14-future-roadmap)

---

## 1. Executive Summary

**VisionSnap** is a production-grade, full-stack computer vision web application that lets users perform real-time image classification directly in the browser. It combines two distinct deep learning models - a **Custom CNN** for handwritten digit recognition and a **MobileNetV2** transfer learning model for cat-vs-dog classification - served through a **FastAPI** backend and consumed by a **React/TypeScript** frontend.

The project originated as an educational **Image Recognition Pipeline** (documented in the Jupyter notebook `Image_Recognition.ipynb`) and evolved into a deployed, user-facing application with a polished UI, Material Design 3 design system, and <1 second inference times.

| Metric | Value |
|---|---|
| **Total Source Files** | ~30 files |
| **Frontend Components** | 7 reusable components |
| **Frontend Pages** | 4 routes |
| **API Endpoints** | 3 (health + 2 prediction) |
| **ML Models** | 2 pre-trained `.keras` models |
| **Digit Recognition Accuracy** | 98.8% (MNIST) |
| **Cat/Dog Classification Accuracy** | 80.0% (Kaggle Cats & Dogs) |
| **Inference Time** | < 1 second |

---

## 2. Key Features

### 🐱🐶 Cat vs Dog Classifier
- Upload any image (JPG, PNG, WebP - up to 10 MB)
- Drag & drop or file browser upload via `react-dropzone`
- Real-time prediction with **confidence scores** and **probability breakdown**
- Powered by **MobileNetV2** (transfer learning from ImageNet)

### ✏️ Digit Recognizer
- Interactive **HTML5 Canvas** drawing tool with touch support
- Draw digits 0–9 freehand on a 280×280 canvas
- Instant classification with **Top-3 predictions** and confidence bars
- Powered by a **Custom 3-Layer CNN** trained on MNIST

### 🎨 Modern UI/UX
- Fully responsive layout (mobile, tablet, desktop)
- Material Design 3 inspired design system
- Glassmorphic navbar with backdrop blur
- Smooth animations and micro-interactions
- Google Inter font with full typographic scale

---

## 3. Technology Stack

### 3.1 Backend & Machine Learning

| Technology | Version | Purpose |
|---|---|---|
| **Python** | 3.8+ | Core language |
| **FastAPI** | 0.111.0 | REST API framework (async, high-performance) |
| **Uvicorn** | 0.30.1 | ASGI server |
| **TensorFlow** | 2.16.1 | Deep learning framework (model loading & inference) |
| **Keras** | (bundled with TF 2.16) | High-level neural network API |
| **Pillow** | 10.3.0 | Image preprocessing (resize, color conversion) |
| **NumPy** | 1.26.4 | Numerical array manipulation |
| **python-multipart** | 0.0.9 | Multipart form data parsing (file uploads) |
| **python-dotenv** | 1.0.1 | Environment variable management |

### 3.2 Frontend

| Technology | Version | Purpose |
|---|---|---|
| **React** | 19.2.7 | UI component library |
| **TypeScript** | 6.0.2 | Static type safety |
| **Vite** | 8.1.1 | Build tool & dev server (HMR) |
| **Tailwind CSS** | 4.3.2 | Utility-first CSS framework |
| **React Router DOM** | 7.18.1 | Client-side routing (SPA navigation) |
| **Axios** | 1.18.1 | HTTP client for API communication |
| **react-dropzone** | 15.0.0 | File drag-and-drop upload |
| **OxLint** | 1.71.0 | Fast JavaScript/TypeScript linter |
| **PostCSS** | 8.5.16 | CSS transformation pipeline |
| **Autoprefixer** | 10.5.2 | Vendor prefix automation |

### 3.3 Deployment & Infrastructure

| Technology | Purpose |
|---|---|
| **Render** | Backend hosting (FastAPI + models) |
| **Vercel** | Frontend hosting (static SPA) |
| **Git / GitHub** | Version control |

### 3.4 Design & Fonts

| Resource | Purpose |
|---|---|
| **Google Fonts - Inter** | Primary typeface (400, 500, 600, 700 weights) |
| **Material Symbols Outlined** | Iconography system |
| **Material Design 3** | Design token & color system inspiration |

---

## 4. System Architecture

### 4.1 High-Level Architecture Diagram

```mermaid
graph TB
    subgraph "🌐 Client (Browser)"
        A["React SPA<br/>Vite + TypeScript"]
        A1["Router<br/>(react-router-dom)"]
        A2["Components<br/>(7 reusable)"]
        A3["API Service<br/>(Axios)"]
    end

    subgraph "⚡ Backend (FastAPI)"
        B["FastAPI App<br/>(ASGI + Uvicorn)"]
        B1["CORS Middleware"]
        B2["Preprocessing<br/>(Pillow + NumPy)"]
        B3["Inference Engine<br/>(TensorFlow)"]
    end

    subgraph "🧠 ML Models"
        C1["MobileNetV2<br/>(mobilenet_cats_dogs.keras)<br/>~10 MB"]
        C2["Custom CNN<br/>(mnist_model.keras)<br/>~0.9 MB"]
    end

    A --> A1 --> A2
    A2 --> A3
    A3 -- "POST /predict/catdog<br/>(multipart/form-data)" --> B
    A3 -- "POST /predict/digit<br/>(multipart/form-data)" --> B
    B --> B1
    B1 --> B2
    B2 --> B3
    B3 --> C1
    B3 --> C2
    B3 -- "JSON Response<br/>(label, confidence, probabilities)" --> A3

    style A fill:#e1e0ff,stroke:#4648d4,color:#07006c
    style B fill:#c9e6ff,stroke:#006591,color:#001e2f
    style C1 fill:#ffdcc5,stroke:#904900,color:#301400
    style C2 fill:#ffdcc5,stroke:#904900,color:#301400
```

### 4.2 Architecture Pattern

The application follows a **Client-Server (REST)** architecture with clear separation of concerns:

| Layer | Responsibility | Technology |
|---|---|---|
| **Presentation** | UI rendering, user interaction, routing | React + TypeScript |
| **API Client** | HTTP communication, request/response serialization | Axios |
| **API Server** | Request handling, validation, CORS | FastAPI |
| **Preprocessing** | Image resizing, normalization, color conversion | Pillow + NumPy |
| **Inference** | Model loading (lifespan), prediction | TensorFlow/Keras |
| **Model Storage** | Serialized model files | `.keras` format on disk |

---

## 5. Machine Learning Models

### 5.1 Model Comparison

| Feature | Cat vs Dog Classifier | Digit Recognizer |
|---|---|---|
| **Architecture** | MobileNetV2 (Fine-tuned) | Custom 3-Layer CNN |
| **Training Strategy** | Transfer Learning (ImageNet weights) | Trained from Scratch |
| **Dataset** | Kaggle Cats & Dogs | MNIST Handwritten Digits |
| **Input Size** | 224 × 224 × 3 (RGB) | 28 × 28 × 1 (Grayscale) |
| **Output** | Sigmoid (binary: Cat/Dog) | Softmax (10 classes: 0–9) |
| **Parameters** | ~2.2 Million | ~225 Thousand |
| **Model File** | `mobilenet_cats_dogs.keras` (10.27 MB) | `mnist_model.keras` (0.93 MB) |
| **Validation Accuracy** | 80.0% | 98.8% |
| **Inference Time** | < 1 second | < 1 second |

### 5.2 MobileNetV2 - Cat vs Dog Classifier

```mermaid
graph LR
    subgraph "Input"
        I["224×224 RGB Image"]
    end

    subgraph "MobileNetV2 Backbone"
        M1["Conv Layers<br/>(ImageNet Pre-trained)"]
        M2["Depthwise Separable<br/>Convolutions"]
        M3["Inverted Residual<br/>Blocks"]
    end

    subgraph "Custom Head"
        H1["Global Average<br/>Pooling"]
        H2["Dense Layer(s)"]
        H3["Sigmoid Output<br/>(0=Cat, 1=Dog)"]
    end

    I --> M1 --> M2 --> M3 --> H1 --> H2 --> H3

    style I fill:#e1e0ff,stroke:#4648d4
    style H3 fill:#c9e6ff,stroke:#006591
```

**Preprocessing Pipeline:**
1. Open image as RGB using Pillow
2. Resize to 224 × 224 pixels
3. Convert to NumPy float32 array
4. Normalize pixel values to `[0, 1]` range
5. Expand dimensions → shape `(1, 224, 224, 3)`

**Postprocessing:**
- Raw sigmoid output: `0.0` = Cat, `1.0` = Dog
- Threshold at `0.5` for label assignment
- Confidence = distance from the decision boundary

### 5.3 Custom CNN - Digit Recognizer

```mermaid
graph LR
    subgraph "Input"
        I["28×28 Grayscale<br/>Canvas Drawing"]
    end

    subgraph "CNN Architecture"
        C1["Conv2D + ReLU<br/>(Layer 1)"]
        P1["MaxPooling2D"]
        C2["Conv2D + ReLU<br/>(Layer 2)"]
        P2["MaxPooling2D"]
        C3["Conv2D + ReLU<br/>(Layer 3)"]
        P3["MaxPooling2D"]
    end

    subgraph "Classifier"
        F["Flatten"]
        D1["Dense + ReLU"]
        D2["Dense (10 units)<br/>Softmax"]
    end

    I --> C1 --> P1 --> C2 --> P2 --> C3 --> P3 --> F --> D1 --> D2

    style I fill:#c9e6ff,stroke:#006591
    style D2 fill:#e1e0ff,stroke:#4648d4
```

**Preprocessing Pipeline:**
1. Convert canvas drawing to grayscale (`"L"` mode)
2. Resize to 28 × 28 pixels
3. Normalize pixel values to `[0, 1]`
4. Auto-invert if background is light (mean > 0.5) - handles white canvas with dark strokes
5. Expand dims → shape `(1, 28, 28, 1)`

**Postprocessing:**
- 10-class softmax output → one probability per digit (0–9)
- `argmax` → predicted digit
- Return **Top-3 predictions** sorted by confidence

---

## 6. API Reference

The backend exposes a RESTful API with automatic interactive docs (Swagger UI) at `/docs`.

### 6.1 Endpoints

| Method | Endpoint | Description | Request | Response |
|---|---|---|---|---|
| `GET` | `/` | Health check | - | `{ status, message }` |
| `POST` | `/predict/catdog` | Classify cat vs dog | `multipart/form-data` (image file) | `{ label, confidence, probabilities }` |
| `POST` | `/predict/digit` | Recognize handwritten digit | `multipart/form-data` (image file) | `{ digit, confidence, top3 }` |

### 6.2 Response Schemas

**Cat/Dog Classification Response:**
```json
{
  "label": "Dog",
  "confidence": 99.2,
  "probabilities": {
    "cat": 0.8,
    "dog": 99.2
  }
}
```

**Digit Recognition Response:**
```json
{
  "digit": 7,
  "confidence": 98.5,
  "top3": [
    { "digit": 7, "confidence": 98.5 },
    { "digit": 1, "confidence": 1.2 },
    { "digit": 9, "confidence": 0.3 }
  ]
}
```

### 6.3 Error Handling

| Status Code | Condition |
|---|---|
| `400` | Non-image file uploaded / Image exceeds 10 MB |
| `500` | Model prediction failure |

### 6.4 CORS Configuration

CORS is fully open (`allow_origins=["*"]`) for development/demo purposes. The `ALLOWED_ORIGINS` env variable exists for production lockdown.

### 6.5 Model Lifecycle

Models are loaded **once** at application startup using FastAPI's `lifespan` context manager and held in memory for the lifetime of the server. This eliminates cold-start latency on each request.

```mermaid
sequenceDiagram
    participant Server as FastAPI Server
    participant Store as Model Store (dict)
    participant TF as TensorFlow

    Note over Server: App Startup (lifespan)
    Server->>TF: load_model("mobilenet_cats_dogs.keras")
    TF-->>Store: models["catdog"] = model
    Server->>TF: load_model("mnist_model.keras")
    TF-->>Store: models["mnist"] = model
    Note over Store: Both models in memory ✅

    Note over Server: App Shutdown (lifespan)
    Server->>Store: models.clear()
```

---

## 7. Frontend Architecture

### 7.1 Component Tree

```mermaid
graph TD
    Root["App.tsx<br/>(BrowserRouter)"]
    Nav["Navbar"]
    Foot["Footer"]

    R1["Route: /<br/>Home"]
    R2["Route: /catdog<br/>CatDogClassifier"]
    R3["Route: /digit<br/>DigitRecognizer"]
    R4["Route: /about<br/>About"]

    UZ["UploadZone"]
    CDR["CatDogResult"]
    DC["DrawingCanvas"]
    DR["DigitResult"]
    CB["ConfidenceBar"]

    Root --> Nav
    Root --> R1
    Root --> R2
    Root --> R3
    Root --> R4
    Root --> Foot

    R2 --> UZ
    R2 --> CDR
    R3 --> DC
    R3 --> DR
    CDR --> CB
    DR --> CB

    style Root fill:#e1e0ff,stroke:#4648d4,color:#07006c
    style R2 fill:#c9e6ff,stroke:#006591
    style R3 fill:#c9e6ff,stroke:#006591
```

### 7.2 Pages

| Page | Route | Description |
|---|---|---|
| **Home** | `/` | Landing page with hero, model cards, and quick stats |
| **CatDogClassifier** | `/catdog` | Image upload + classification flow |
| **DigitRecognizer** | `/digit` | Canvas drawing + digit recognition flow |
| **About** | `/about` | Technical details, model cards, training pipeline, tech stack |

### 7.3 Components

| Component | File | Purpose |
|---|---|---|
| **Navbar** | `Navbar.tsx` | Fixed top nav with active link highlighting & glassmorphic blur |
| **Footer** | `Footer.tsx` | 4-column footer with branding and legal links |
| **UploadZone** | `UploadZone.tsx` | Drag-and-drop image upload (uses `react-dropzone`) |
| **DrawingCanvas** | `DrawingCanvas.tsx` | HTML5 Canvas with mouse + touch drawing support |
| **CatDogResult** | `CatDogResult.tsx` | Cat/Dog prediction display with confidence bars |
| **DigitResult** | `DigitResult.tsx` | Digit prediction with Top-3 breakdown chart |
| **ConfidenceBar** | `ConfidenceBar.tsx` | Reusable animated progress bar |

### 7.4 Services & Types

**API Service** (`services/api.ts`):
- Creates an Axios instance with `VITE_API_URL` as base URL
- Exports `classifyCatDog(file: File)` and `classifyDigit(blob: Blob)`
- Uses `FormData` for multipart uploads

**Type Definitions** (`types/index.ts`):
```typescript
interface CatDogResultType {
  label: 'Cat' | 'Dog';
  confidence: number;
  probabilities: { cat: number; dog: number };
}

interface DigitResultType {
  digit: number;
  confidence: number;
  top3: Array<{ digit: number; confidence: number }>;
}
```

### 7.5 Routing

```mermaid
graph LR
    B["BrowserRouter"]
    B --> H["/  →  Home"]
    B --> C["/catdog  →  CatDogClassifier"]
    B --> D["/digit  →  DigitRecognizer"]
    B --> A["/about  →  About"]

    style B fill:#e1e0ff,stroke:#4648d4
```

All routes render within a shared layout shell: `Navbar` (top) + `Footer` (bottom).

---

## 8. Design System

### 8.1 Color Palette (Material Design 3)

The project uses a comprehensive **Material Design 3** color system defined in `tailwind.config.js`:

| Token | Hex | Usage |
|---|---|---|
| `primary` | `#4648D4` | Primary actions, buttons, links |
| `secondary` | `#006591` | Secondary actions, digit recognizer accent |
| `tertiary` | `#904900` | Tertiary highlights |
| `surface` | `#FCF8FF` | Page backgrounds |
| `surface-container` | `#EFECF8` | Card backgrounds |
| `on-surface` | `#1B1B23` | Text on surface |
| `error` | `#BA1A1A` | Error states |
| `outline-variant` | `#C7C4D7` | Borders and dividers |

### 8.2 Typography Scale

All typography uses the **Inter** font family with a structured scale:

| Token | Size | Line Height | Weight |
|---|---|---|---|
| `display-lg` | 48px | 56px | 700 (Bold) |
| `headline-lg` | 32px | 40px | 600 (SemiBold) |
| `headline-md` | 24px | 32px | 600 |
| `body-lg` | 18px | 28px | 400 |
| `body-md` | 16px | 24px | 400 |
| `body-sm` | 14px | 20px | 400 |
| `label-md` | 14px | 20px | 600 |
| `label-sm` | 12px | 16px | 500 |

### 8.3 Spacing Scale

| Token | Value | Usage |
|---|---|---|
| `base` | 4px | Minimum spacing unit |
| `xs` | 8px | Tight gaps |
| `sm` | 12px | Component padding |
| `md` | 16px | Section gaps |
| `lg` | 24px | Card padding |
| `xl` | 32px | Large sections |
| `xxl` | 48px | Footer padding |
| `gutter` | 24px | Page horizontal padding |
| `container-max` | 1280px | Maximum content width |

### 8.4 Border Radius

| Token | Value |
|---|---|
| `DEFAULT` | 4px |
| `lg` | 8px |
| `xl` | 12px |
| `full` | 9999px (pill shape) |

---

## 9. Project File Structure

```
VisionSnap/
│
├── 📄 README.md                         # Main project README (setup instructions)
├── 📄 PROJECT_REPORT.md                 # This file - extended project documentation
├── 📄 .gitignore                        # Git ignore rules
├── 📓 Image_Recognition.ipynb           # Original Jupyter notebook (training pipeline)
│
├── 🔧 backend/                          # FastAPI Backend
│   ├── 📄 main.py                       # Application entry point (routes, middleware, preprocessing)
│   ├── 📄 requirements.txt              # Python dependencies
│   ├── 📄 .env                          # Environment variables (ALLOWED_ORIGINS)
│   ├── 📄 README.md                     # Backend-specific documentation
│   └── 🧠 models/                       # Pre-trained ML model files
│       ├── mnist_model.keras            # Custom CNN (digit recognition) - 0.93 MB
│       └── mobilenet_cats_dogs.keras    # MobileNetV2 (cat/dog) - 10.27 MB
│
└── 🎨 frontend/                         # React Frontend
    ├── 📄 index.html                    # HTML shell (fonts, Material Symbols)
    ├── 📄 package.json                  # NPM dependencies & scripts
    ├── 📄 package-lock.json             # Lockfile
    ├── 📄 vite.config.ts                # Vite build configuration
    ├── 📄 tailwind.config.js            # Tailwind CSS design tokens
    ├── 📄 tsconfig.json                 # TypeScript root config
    ├── 📄 tsconfig.app.json             # TypeScript app config (ES2023, React JSX)
    ├── 📄 tsconfig.node.json            # TypeScript node config
    ├── 📄 .oxlintrc.json                # OxLint configuration
    ├── 📄 .env                          # Frontend env (VITE_API_URL)
    ├── 📄 .env.example                  # Env template
    ├── 📄 .gitignore                    # Frontend-specific ignore rules
    ├── 📄 README.md                     # Frontend-specific documentation
    │
    ├── 📁 public/                       # Static assets (served as-is)
    │   ├── favicon.svg                  # Browser tab icon
    │   └── icons.svg                    # SVG icon sprite
    │
    └── 📁 src/                          # Application source code
        ├── 📄 main.tsx                  # React DOM entry (StrictMode)
        ├── 📄 App.tsx                   # Root component (BrowserRouter + Routes)
        ├── 📄 index.css                 # Tailwind CSS entry point
        │
        ├── 📁 assets/                   # Static imported assets
        │   ├── hero.png                 # Hero section image
        │   ├── react.svg                # React logo
        │   └── vite.svg                 # Vite logo
        │
        ├── 📁 components/               # Reusable UI components
        │   ├── Navbar.tsx               # Fixed top navigation bar
        │   ├── Footer.tsx               # Site-wide footer
        │   ├── UploadZone.tsx           # Drag-and-drop image upload
        │   ├── DrawingCanvas.tsx        # HTML5 Canvas for digit drawing
        │   ├── CatDogResult.tsx         # Cat/Dog classification result card
        │   ├── DigitResult.tsx          # Digit recognition result card
        │   └── ConfidenceBar.tsx        # Reusable confidence progress bar
        │
        ├── 📁 pages/                    # Route-level page components
        │   ├── Home.tsx                 # Landing page (hero + model cards + stats)
        │   ├── CatDogClassifier.tsx     # Cat vs Dog classification page
        │   ├── DigitRecognizer.tsx       # Digit recognition page
        │   └── About.tsx               # About page (models, pipeline, tech stack)
        │
        ├── 📁 services/                 # API communication layer
        │   └── api.ts                   # Axios instance + API call functions
        │
        └── 📁 types/                    # TypeScript type definitions
            └── index.ts                 # Shared interfaces (CatDogResultType, DigitResultType)
```

### 9.1 File Count Summary

| Category | Count | Total Size |
|---|---|---|
| Backend source files | 2 (main.py, requirements.txt) | ~4.3 KB |
| ML model files | 2 | ~11.2 MB |
| Frontend source files (TSX/TS) | 14 | ~60 KB |
| Config files | 8 | ~8 KB |
| Documentation (README) | 3 + this report | ~5 KB |

---

## 10. Data Flow & Sequence Diagrams

### 10.1 Cat vs Dog - Full Request Lifecycle

```mermaid
sequenceDiagram
    actor User
    participant UI as React Frontend
    participant API as Axios Service
    participant Server as FastAPI Backend
    participant Pre as Preprocessor
    participant Model as MobileNetV2

    User->>UI: Drop/Upload image file
    UI->>UI: Create preview (URL.createObjectURL)
    UI->>UI: Set loading state
    UI->>API: classifyCatDog(file)
    API->>Server: POST /predict/catdog<br/>(FormData with image)

    Server->>Server: Validate content-type & file size
    Server->>Pre: preprocess_catdog(image_bytes)
    Pre->>Pre: PIL.Image.open → RGB
    Pre->>Pre: Resize to 224×224
    Pre->>Pre: Normalize to [0,1]
    Pre->>Pre: Expand dims → (1,224,224,3)
    Pre-->>Server: NumPy array

    Server->>Model: model.predict(array)
    Model-->>Server: sigmoid output [0..1]

    Server->>Server: Compute label, confidence, probabilities
    Server-->>API: JSON response

    API-->>UI: CatDogResultType
    UI->>UI: Display CatDogResult component
    UI->>User: Show label + confidence + breakdown
```

### 10.2 Digit Recognizer - Full Request Lifecycle

```mermaid
sequenceDiagram
    actor User
    participant Canvas as DrawingCanvas
    participant UI as React Page
    participant API as Axios Service
    participant Server as FastAPI Backend
    participant Pre as Preprocessor
    participant Model as Custom CNN

    User->>Canvas: Draw digit on canvas (mouse/touch)
    User->>Canvas: Click "Classify Digit"
    Canvas->>Canvas: canvas.toBlob("image/png")
    Canvas->>UI: onPredict(blob)
    UI->>UI: Set loading state
    UI->>API: classifyDigit(blob)
    API->>Server: POST /predict/digit<br/>(FormData with PNG blob)

    Server->>Server: Validate content-type
    Server->>Pre: preprocess_digit(image_bytes)
    Pre->>Pre: PIL.Image.open → Grayscale
    Pre->>Pre: Resize to 28×28
    Pre->>Pre: Normalize to [0,1]
    Pre->>Pre: Auto-invert if light bg
    Pre->>Pre: Expand dims → (1,28,28,1)
    Pre-->>Server: NumPy array

    Server->>Model: model.predict(array)
    Model-->>Server: softmax output (10 classes)

    Server->>Server: argmax → digit, top-3 sort
    Server-->>API: JSON response

    API-->>UI: DigitResultType
    UI->>UI: Display DigitResult component
    UI->>User: Show digit + confidence + top-3 breakdown
```

---

## 11. Training Pipeline

The ML models were trained through a structured pipeline documented in `Image_Recognition.ipynb`:

```mermaid
graph LR
    subgraph "Phase 1: Data"
        A1["📦 Raw Dataset<br/>(MNIST / Kaggle)"]
        A2["🔄 Preprocessing<br/>Resize, Normalize,<br/>Augment"]
        A3["✂️ Train/Val/Test<br/>Split"]
    end

    subgraph "Phase 2: Training"
        B1["🏗️ Model Design<br/>CNN / MobileNetV2"]
        B2["⚙️ Compile<br/>Optimizer: Adam<br/>Loss: CrossEntropy"]
        B3["🏋️ Training Loop<br/>TensorFlow/Keras"]
    end

    subgraph "Phase 3: Evaluation"
        C1["📊 Metrics<br/>Accuracy, Loss"]
        C2["📈 Visualization<br/>Confusion Matrix"]
    end

    subgraph "Phase 4: Deployment"
        D1["💾 Export<br/>.keras format"]
        D2["🚀 Serve via<br/>FastAPI"]
        D3["🌐 Frontend<br/>React UI"]
    end

    A1 --> A2 --> A3 --> B1 --> B2 --> B3 --> C1 --> C2 --> D1 --> D2 --> D3

    style A1 fill:#e1e0ff,stroke:#4648d4
    style B3 fill:#c9e6ff,stroke:#006591
    style D1 fill:#ffdcc5,stroke:#904900
    style D3 fill:#e1e0ff,stroke:#4648d4
```

### Training Objectives
1. **Master Image Preprocessing** - resizing, normalization, augmentation
2. **Build CNNs from Scratch** - 3-layer ConvNet for MNIST
3. **Leverage Transfer Learning** - MobileNetV2 fine-tuning for Cats vs Dogs
4. **Optimize Model Performance** - hyperparameter tuning, early stopping

---

## 12. Deployment Architecture

```mermaid
graph TB
    subgraph "User's Browser"
        FE["React SPA<br/>(Static Files)"]
    end

    subgraph "Vercel CDN"
        V["Static Hosting<br/>HTML/JS/CSS/Assets"]
    end

    subgraph "Render Cloud"
        R["FastAPI Server<br/>(Uvicorn)"]
        M["Model Files<br/>(.keras on disk)"]
    end

    FE <-- "HTTPS" --> V
    FE <-- "REST API<br/>(HTTPS + CORS)" --> R
    R --> M

    style FE fill:#e1e0ff,stroke:#4648d4
    style V fill:#c9e6ff,stroke:#006591
    style R fill:#ffdcc5,stroke:#904900
```

| Component | Platform | URL Pattern |
|---|---|---|
| Frontend SPA | Vercel | `https://<app>.vercel.app` |
| Backend API | Render | `https://<app>.onrender.com` |
| API Docs (Swagger) | Render | `https://<app>.onrender.com/docs` |

**Environment Variables:**

| Variable | Location | Purpose |
|---|---|---|
| `VITE_API_URL` | Frontend `.env` | Backend API base URL |
| `ALLOWED_ORIGINS` | Backend `.env` | CORS allowed origins |

---

## 13. Performance Metrics

| Metric | Value | Notes |
|---|---|---|
| **MNIST Test Accuracy** | 98.8% | Custom 3-Layer CNN |
| **Cat/Dog Val Accuracy** | 80.0% | MobileNetV2 fine-tuned |
| **Inference Latency** | < 1 second | Per-prediction (CPU) |
| **MNIST Model Size** | 0.93 MB | Lightweight for deployment |
| **Cat/Dog Model Size** | 10.27 MB | Fits within free-tier hosting |
| **Max Upload Size** | 10 MB | Backend validation |
| **Supported Formats** | JPG, PNG, WebP | Pillow-based processing |
| **Frontend Bundle** | Vite-optimized | Tree-shaken + minified |

---