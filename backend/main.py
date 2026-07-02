from contextlib import asynccontextmanager
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import numpy as np
import io, os
import tensorflow as tf
from tensorflow.keras.applications.mobilenet_v2 import \
    preprocess_input as mobilenet_preprocess
from dotenv import load_dotenv

load_dotenv()

# ── Model store ──────────────────────────────────────────────────
models: dict = {}

@asynccontextmanager
async def lifespan(app: FastAPI):
    models["catdog"] = tf.keras.models.load_model(
        "models/mobilenet_cats_dogs.h5"
    )
    models["mnist"] = tf.keras.models.load_model(
        "models/mnist_model.h5"
    )
    print("Both models loaded")
    yield
    models.clear()

# ── App ──────────────────────────────────────────────────────────
app = FastAPI(
    title="VisionSnap API",
    version="1.0.0",
    lifespan=lifespan,
)

origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Preprocessing ────────────────────────────────────────────────
def preprocess_catdog(image_bytes: bytes) -> np.ndarray:
    """Resize to 224×224 RGB, apply MobileNetV2 normalisation."""
    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    img = img.resize((224, 224))
    arr = np.array(img, dtype=np.float32)
    arr = np.expand_dims(arr, axis=0)          # (1,224,224,3)
    arr = mobilenet_preprocess(arr)             # scale to [-1, 1]
    return arr

def preprocess_digit(image_bytes: bytes) -> np.ndarray:
    """Grayscale 28×28, invert if light bg, normalise to [0,1]."""
    img = Image.open(io.BytesIO(image_bytes)).convert("L")
    img = img.resize((28, 28))
    arr = np.array(img, dtype=np.float32) / 255.0
    if arr.mean() > 0.5:           # light bg (drawn digit) → invert
        arr = 1.0 - arr
    arr = np.expand_dims(arr, axis=0)   # batch dim  → (1,28,28)
    arr = np.expand_dims(arr, axis=-1)  # channel dim → (1,28,28,1)
    return arr

# ── Routes ───────────────────────────────────────────────────────
@app.get("/")
async def health():
    return {"status": "ok", "message": "VisionSnap API running"}

@app.post("/predict/catdog")
async def predict_catdog(file: UploadFile = File(...)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(400, "File must be an image (JPG/PNG/WEBP)")

    raw_bytes = await file.read()
    if len(raw_bytes) > 10 * 1024 * 1024:
        raise HTTPException(400, "Image too large. Max 10 MB.")

    try:
        arr = preprocess_catdog(raw_bytes)
        raw = float(models["catdog"].predict(arr, verbose=0)[0][0])
    except Exception as e:
        raise HTTPException(500, f"Prediction failed: {e}")

    # raw = sigmoid output: 0 = Cat, 1 = Dog
    label = "Dog" if raw > 0.5 else "Cat"
    conf  = raw if raw > 0.5 else 1.0 - raw

    return {
        "label":         label,
        "confidence":    round(conf * 100, 1),
        "probabilities": {
            "cat": round((1.0 - raw) * 100, 1),
            "dog": round(raw * 100, 1),
        },
    }

@app.post("/predict/digit")
async def predict_digit(file: UploadFile = File(...)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(400, "File must be an image")

    raw_bytes = await file.read()

    try:
        arr   = preprocess_digit(raw_bytes)
        preds = models["mnist"].predict(arr, verbose=0)[0]   # (10,)
    except Exception as e:
        raise HTTPException(500, f"Prediction failed: {e}")

    digit = int(np.argmax(preds))
    conf  = float(preds[digit])

    top3_idx = np.argsort(preds)[::-1][:3]
    top3 = [
        {"digit": int(i), "confidence": round(float(preds[i]) * 100, 1)}
        for i in top3_idx
    ]

    return {
        "digit":      digit,
        "confidence": round(conf * 100, 1),
        "top3":       top3,
    }
