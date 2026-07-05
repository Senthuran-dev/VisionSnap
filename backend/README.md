# VisionSnap Backend

This directory contains the Python FastAPI backend for the VisionSnap application. It serves as the inference engine, receiving images from the frontend and returning predictions using TensorFlow/Keras models.

## 🛠️ Tech Stack
- **FastAPI**: Modern, high-performance web framework for building APIs
- **TensorFlow / Keras**: Deep learning framework used for model inference
- **Pillow & NumPy**: Image processing and array manipulation
- **Uvicorn**: ASGI web server

## 📂 Models
The backend expects pre-trained models to be placed in the `models/` directory:
- `models/mnist_model.keras`: Custom CNN for handwritten digit recognition.
- `models/mobilenet_cats_dogs.keras`: MobileNetV2 architecture fine-tuned for cat vs dog classification.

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

4. **Start the API Server**
   ```bash
   uvicorn main:app --reload --port 8001
   ```
   The API will be available at `http://127.0.0.1:8001`. You can view the interactive API documentation (Swagger UI) at `http://127.0.0.1:8001/docs`.
