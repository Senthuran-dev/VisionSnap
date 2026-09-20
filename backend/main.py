from contextlib import asynccontextmanager
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import numpy as np
import io
import os
import tensorflow as tf
from pydantic import BaseModel
from dotenv import load_dotenv
from pathlib import Path

load_dotenv()

# ── Model store ──────────────────────────────────────────────────
BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "models"
models: dict = {}

@asynccontextmanager
async def lifespan(app: FastAPI):
    models["catdog"] = tf.keras.models.load_model(
        MODEL_DIR / "mobilenet_cats_dogs.keras"
    )
    models["mnist"] = tf.keras.models.load_model(
        MODEL_DIR / "mnist_model.keras"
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

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("ALLOWED_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Preprocessing ────────────────────────────────────────────────
def preprocess_catdog(image_bytes: bytes) -> np.ndarray:
    """Resize to 224×224 RGB, scale to [0, 1] to match training."""
    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    img = img.resize((224, 224))
    arr = np.array(img, dtype=np.float32) / 255.0
    arr = np.expand_dims(arr, axis=0)          # (1,224,224,3)
    return arr

def preprocess_digit(image_bytes: bytes) -> np.ndarray:
    """Grayscale 28×28, invert if light bg, normalise to [0,1]."""
    img = Image.open(io.BytesIO(image_bytes)).convert("L")
    img = img.resize((28, 28))
    arr = np.array(img, dtype=np.float32) / 255.0
    # Use border pixels to determine background color (robust to thick/bold digits)
    border_pixels = np.concatenate([arr[0, :], arr[-1, :], arr[:, 0], arr[:, -1]])
    if border_pixels.mean() > 0.5: # light bg (drawn digit) → invert
        arr = 1.0 - arr
    arr = np.expand_dims(arr, axis=0)   # batch dim  → (1,28,28)
    arr = np.expand_dims(arr, axis=-1)  # channel dim → (1,28,28,1)
    return arr

# ── Routes ───────────────────────────────────────────────────────
@app.get("/")
async def health():
    return {"status": "ok", "message": "VisionSnap API running"}

class Probabilities(BaseModel):
    cat: float
    dog: float

class CatDogResponse(BaseModel):
    label: str
    confidence: float
    probabilities: Probabilities

@app.post("/predict/catdog", response_model=CatDogResponse)
async def predict_catdog(file: UploadFile = File(...)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(400, "File must be an image (JPG/PNG/WEBP)")

    raw_bytes = await file.read()
    if len(raw_bytes) > 10 * 1024 * 1024:
        raise HTTPException(400, "Image too large. Max 10 MB.")

    try:
        arr = preprocess_catdog(raw_bytes)
        raw = float(models["catdog"].predict(arr, verbose=0)[0][0])
    except Exception:
        raise HTTPException(500, "Internal Server Error during prediction")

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

class Top3Prediction(BaseModel):
    digit: int
    confidence: float

class DigitResponse(BaseModel):
    digit: int
    confidence: float
    top3: list[Top3Prediction]

@app.post("/predict/digit", response_model=DigitResponse)
async def predict_digit(file: UploadFile = File(...)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(400, "File must be an image")

    raw_bytes = await file.read()
    if len(raw_bytes) > 10 * 1024 * 1024:
        raise HTTPException(400, "Image too large. Max 10 MB.")

    try:
        arr   = preprocess_digit(raw_bytes)
        preds = models["mnist"].predict(arr, verbose=0)[0]   # (10,)
    except Exception:
        raise HTTPException(500, "Internal Server Error during prediction")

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
