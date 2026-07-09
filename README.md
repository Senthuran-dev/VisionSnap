# VisionSnap

VisionSnap is a modern, full-stack computer vision application that allows users to interactively use Deep Learning models from their browser. It features two primary capabilities:
1. **Digit Recognizer**: A canvas-based drawing tool that classifies handwritten digits in real-time using a Custom CNN.
2. **Cat vs Dog Classifier**: An image upload tool that classifies pictures using a pre-trained MobileNetV2 architecture.

## 🏗️ Architecture
- **Frontend**: A highly responsive, beautifully styled UI built with **React**, **TypeScript**, **Vite**, and **TailwindCSS**.
- **Backend**: A blazing-fast **FastAPI** server that loads and runs TensorFlow/Keras models and serves predictions via REST API endpoints.
- **Machine Learning**: Pre-trained deep learning models (`.keras` files) trained on the MNIST and Kaggle Cats vs Dogs datasets.

## 🚀 Getting Started

### Prerequisites
- [Git LFS](https://git-lfs.github.com/) (Required for downloading model files)
- [Node.js](https://nodejs.org/) (for the frontend)
- [Python 3.8+](https://www.python.org/) (for the backend)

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
uvicorn main:app --reload --port 8001
```
*(See `backend/README.md` for more details)*

### 2. Run the Frontend (React/Vite)
The frontend provides the graphical user interface. Open a new terminal window:
```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory and add the backend URL:
```env
VITE_API_URL=http://localhost:8001
```

Then start the development server:
```bash
npm run dev
```
*(See `frontend/README.md` for more details)*

Open `http://localhost:5173` in your browser and start classifying!

---

## 🔬 Background (Original Project)
This repository originated as an educational **Image Recognition Pipeline** demonstrating the evolution of a computer vision system-from basic digit recognition to sophisticated image classification using state-of-the-art architectures. You can find the original Jupyter Notebook (`Image_Recognition.ipynb`) in the root directory.

**Original Objectives:**
- Master Image Preprocessing
- Build CNNs from Scratch
- Leverage Transfer Learning
- Optimize Model Performance
