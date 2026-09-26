# VisionSnap Backend

This directory contains the Python FastAPI backend for the VisionSnap application. It serves as the inference engine, receiving images from the frontend and returning predictions using TensorFlow/Keras models.

### ⚡ Architecture Optimization: TensorFlow Lite (TFLite)
Initially, deploying the full TensorFlow library (600MB+) to serve `.keras` models caused Out-Of-Memory (OOM) crashes and slow builds on constrained servers like Render. To solve this, the trained `.keras` models were exported to the highly optimized `.tflite` format, and the backend was rewritten to use the lightweight `tflite-runtime`. This reduced the deployment size to under 50MB, dropped memory consumption by over 80%, and yielded near-instant cold starts with zero accuracy loss.

**Training vs Inference:**
- **Training Phase:** Always done using full TensorFlow (`.keras`) on a powerful machine to calculate gradients and update weights.
- **Inference Phase:** Deployed using TensorFlow Lite (`.tflite`) on the web server, which only keeps the bare minimum math required to run predictions.

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **Python** | 3.9–3.12 | Core language (Recommended: Python 3.11) |
| **FastAPI** | 0.111.0 | REST API framework (async, high-performance) |
| **Uvicorn** | 0.30.1 | ASGI web server (with `standard` extras) |
| **TensorFlow** | 2.16.1 | Deep learning framework (model loading & inference) |
| **Keras** | bundled with TF 2.16 | High-level neural network API |
| **Pillow** | 10.3.0 | Image preprocessing (resize, color conversion) |
| **NumPy** | 1.26.4 | Numerical array manipulation |
| **python-multipart** | 0.0.9 | Multipart form data parsing (file uploads) |
| **python-dotenv** | 1.0.1 | Environment variable management from `.env` files |

## 📂 Models

The backend expects pre-trained models to be placed in the `models/` directory:

| Model File | Architecture | Task | Size |
|---|---|---|---|
| `models/mnist_model.keras` | Custom CNN (2 Conv2D + Dropout) | Handwritten digit recognition (0–9) | ~0.9 MB |
| `models/emnist_model.keras` | Custom CNN (2 Conv2D + Dropout) | Handwritten letter recognition (A-Z) | ~0.9 MB |
| `models/cifar10_model.keras` | Custom VGG-style CNN | CIFAR-10 object classification (10 classes) | ~16.2 MB |
| `tf.keras.applications` | MobileNetV2 (ImageNet weights) | Image classification | N/A (runtime download) |

Both models are loaded **once** at application startup using FastAPI's `lifespan` context manager and held in memory for the lifetime of the server, eliminating cold-start latency.

### 🧠 Model Architecture Comparison

#### 1. The "Universal" Image Classifier (MobileNetV2)
- **How it was built (Methodology):** Transfer Learning. It is not train this from scratch. Google trained it on 1.2 million images, and you just downloaded its pre-trained "brain" (weights).
- **Architecture:** Extremely complex and deep. It uses advanced techniques like "Inverted Residual Blocks" to be highly accurate but small enough to run on mobile phones.
- **Input / Output:** Takes in high-resolution 224x224 RGB (Color) images. It outputs probabilities for 1,000 different everyday objects (dogs, cars, coffee mugs, etc.).

#### 2. The CIFAR-10 CNN
- **How it was built (Methodology):** Trained entirely from scratch. Started with a blank neural network and fed it 60,000 tiny images until it learned to recognize patterns.
- **Architecture:** A custom VGG-style Convolutional Neural Network (CNN). It is a classic, straightforward deep learning architecture where you stack Convolutional layers, Max Pooling layers, and Dropout layers.
- **Input / Output:** Takes in very tiny, pixelated 32x32 RGB (Color) images. It only knows how to classify exactly 10 specific objects (Airplane, Car, Bird, Cat, Deer, Dog, Frog, Horse, Ship, Truck).

#### 3. The Character Recognizer (MNIST / EMNIST)
- **How it was built (Methodology):** Also trained entirely from scratch.
- **Architecture:** A Simple Custom CNN. Because recognizing digits is an easy task for AI, this model only needs 2 Convolutional layers to achieve 98.8% accuracy. It is the smallest and fastest model in your app (under 1 Megabyte!).
- **Input / Output:** Takes in 28x28 Grayscale images (no color, just black and white). It outputs probabilities for exactly 10 digits (0-9) or 26 letters (A-Z).

## 🌐 API Endpoints

| Method | Endpoint | Description | Response |
|---|---|---|---|
| `GET` | `/` | Health check | `{ status, message }` |
| `POST` | `/predict/image` | Image classification | `{ label, confidence, top3 }` |
| `POST` | `/predict/digit` | Digit recognition | `{ digit, confidence, top3 }` |
| `POST` | `/predict/letter` | Letter recognition | `{ letter, confidence, top3 }` |
| `POST` | `/predict/cifar` | CIFAR-10 object classification | `{ label, confidence, top3 }` |

Both prediction endpoints accept `multipart/form-data` with an image file. Files must be a valid image type and ≤ 10 MB.

**Interactive API docs (Swagger UI)** are available at `/docs` when the server is running.

## ⚙️ Environment Variables

Copy the `.env.example` file to `.env` and customize as needed:

```env
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
```

| Variable | Default | Purpose |
|---|---|---|
| `ALLOWED_ORIGINS` | `*` (all origins) | Comma-separated list of allowed CORS origins |

## 🚀 Development Setup

1. **Create Virtual Environment**
   ```bash
   python -m venv venv
   ```

2. **Activate Virtual Environment**
   - **Windows (PowerShell):** `.\venv\Scripts\Activate.ps1`
   - **macOS/Linux:** `source venv/bin/activate`

3. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure Environment**
   ```bash
   cp .env.example .env
   # Edit .env if needed
   ```

5. **Start the API Server**
   ```bash
   uvicorn main:app --reload --port 8001
   ```
   The API will be available at `http://127.0.0.1:8001`.
   Interactive API documentation (Swagger UI): `http://127.0.0.1:8001/docs`.

## 🔧 Preprocessing Details

### Image (`/predict/image`)
1. Open image as RGB (Pillow)
2. Resize to 224 × 224 pixels
3. Normalize to `[0, 1]` (float32)
4. Expand dimensions → `(1, 224, 224, 3)`

### Digit & Letter (`/predict/digit` and `/predict/letter`)
1. Convert to grayscale (`"L"` mode)
2. Resize to 28 × 28 pixels
3. Normalize to `[0, 1]` (float32)
4. Auto-invert if border pixels have a light mean (> 0.5)  handles white canvas with dark strokes
5. Expand dimensions → `(1, 28, 28, 1)`

### CIFAR-10 (`/predict/cifar`)
1. Open image as RGB (Pillow)
2. Resize to 32 × 32 pixels
3. Normalize to `[0, 1]` (float32)
4. Expand dimensions → `(1, 32, 32, 3)`

## 🔄 Retraining Models

If you wish to retrain the EMNIST model from scratch, you will need the `tensorflow-datasets` package, which is not included in the default `requirements.txt` to keep the production environment lightweight. 

```bash
pip install tensorflow-datasets
python train_emnist.py
```
