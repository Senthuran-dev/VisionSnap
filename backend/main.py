from contextlib import asynccontextmanager
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import numpy as np
import io
import os
import tflite_runtime.interpreter as tflite
from pydantic import BaseModel
from dotenv import load_dotenv
from pathlib import Path

load_dotenv()

# ── Model store ──────────────────────────────────────────────────
BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "models"
models: dict = {}
imagenet_labels = []

def load_tflite_model(path: Path):
    if not path.exists():
        return None
    interpreter = tflite.Interpreter(model_path=str(path))
    interpreter.allocate_tensors()
    return interpreter

@asynccontextmanager
async def lifespan(app: FastAPI):
    models["image"] = load_tflite_model(MODEL_DIR / "mobilenet_v2.tflite")
    models["mnist"] = load_tflite_model(MODEL_DIR / "mnist_model.tflite")
    models["emnist"] = load_tflite_model(MODEL_DIR / "emnist_model.tflite")
    models["cifar"] = load_tflite_model(MODEL_DIR / "cifar10_model.tflite")
    
    # Load ImageNet labels
    labels_path = MODEL_DIR / "imagenet_labels.txt"
    if labels_path.exists():
        with open(labels_path, "r") as f:
            lines = f.read().splitlines()
            # If the TFLite model outputs 1000 classes but labels has 1001, we skip 'background'
            if len(lines) == 1001:
                imagenet_labels.extend(lines[1:])
            else:
                imagenet_labels.extend(lines)
    
    if not models["cifar"]:
        print("CIFAR-10 model not found. /predict/cifar will not work.")
    print("All models loaded via TFLite")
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
def preprocess_image(image_bytes: bytes) -> np.ndarray:
    """Resize to 224×224 RGB, preprocess for MobileNetV2 (-1 to 1)."""
    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    img = img.resize((224, 224))
    arr = np.array(img, dtype=np.float32)
    arr = (arr / 127.5) - 1.0 # MobileNetV2 preprocessing
    return np.expand_dims(arr, axis=0)

def preprocess_digit(image_bytes: bytes) -> np.ndarray:
    """Grayscale 28×28, invert if light bg, normalise to [0,1]."""
    img = Image.open(io.BytesIO(image_bytes)).convert("L")
    img = img.resize((28, 28))
    arr = np.array(img, dtype=np.float32) / 255.0
    border_pixels = np.concatenate([arr[0, :], arr[-1, :], arr[:, 0], arr[:, -1]])
    if border_pixels.mean() > 0.5:
        arr = 1.0 - arr
    arr = np.expand_dims(arr, axis=0)
    return np.expand_dims(arr, axis=-1)

def preprocess_cifar(image_bytes: bytes) -> np.ndarray:
    """Resize to 32×32 RGB, normalize to [0, 1]."""
    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    img = img.resize((32, 32))
    arr = np.array(img, dtype=np.float32) / 255.0
    return np.expand_dims(arr, axis=0)

def run_inference(interpreter, input_data: np.ndarray) -> np.ndarray:
    input_details = interpreter.get_input_details()
    output_details = interpreter.get_output_details()
    interpreter.set_tensor(input_details[0]['index'], input_data)
    interpreter.invoke()
    return interpreter.get_tensor(output_details[0]['index'])

# ── Routes ───────────────────────────────────────────────────────
@app.get("/")
async def health():
    return {"status": "ok", "message": "VisionSnap API running"}

class Top3ImagePrediction(BaseModel):
    label: str
    confidence: float

class ImageResponse(BaseModel):
    label: str
    confidence: float
    top3: list[Top3ImagePrediction]

@app.post("/predict/image", response_model=ImageResponse)
async def predict_image(file: UploadFile = File(...)):
    if not models["image"] or not imagenet_labels:
        raise HTTPException(500, "MobileNet model or labels not loaded.")
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(400, "File must be an image (JPG/PNG/WEBP)")
    
    raw_bytes = await file.read()
    if len(raw_bytes) > 10 * 1024 * 1024:
        raise HTTPException(400, "Image too large. Max 10 MB.")
    
    try:
        arr = preprocess_image(raw_bytes)
        preds = run_inference(models["image"], arr)[0]
    except Exception:
        raise HTTPException(500, "Internal Server Error during prediction")
    
    top3_idx = np.argsort(preds)[::-1][:3]
    top3 = [
        {"label": imagenet_labels[i].replace("_", " ").title(), "confidence": round(float(preds[i]) * 100, 1)}
        for i in top3_idx
    ]
    
    return {
        "label": top3[0]["label"],
        "confidence": top3[0]["confidence"],
        "top3": top3,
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
    if not models["mnist"]:
        raise HTTPException(500, "MNIST model not loaded.")
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(400, "File must be an image")
    
    raw_bytes = await file.read()
    if len(raw_bytes) > 10 * 1024 * 1024:
        raise HTTPException(400, "Image too large. Max 10 MB.")
    
    try:
        arr = preprocess_digit(raw_bytes)
        preds = run_inference(models["mnist"], arr)[0]
    except Exception:
        raise HTTPException(500, "Internal Server Error during prediction")
    
    digit = int(np.argmax(preds))
    conf = float(preds[digit])
    top3_idx = np.argsort(preds)[::-1][:3]
    top3 = [{"digit": int(i), "confidence": round(float(preds[i]) * 100, 1)} for i in top3_idx]
    
    return {"digit": digit, "confidence": round(conf * 100, 1), "top3": top3}

class Top3LetterPrediction(BaseModel):
    letter: str
    confidence: float

class LetterResponse(BaseModel):
    letter: str
    confidence: float
    top3: list[Top3LetterPrediction]

@app.post("/predict/letter", response_model=LetterResponse)
async def predict_letter(file: UploadFile = File(...)):
    if not models["emnist"]:
        raise HTTPException(500, "EMNIST model not loaded.")
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(400, "File must be an image")
    
    raw_bytes = await file.read()
    if len(raw_bytes) > 10 * 1024 * 1024:
        raise HTTPException(400, "Image too large. Max 10 MB.")
    
    try:
        arr = preprocess_digit(raw_bytes)
        preds = run_inference(models["emnist"], arr)[0]
    except Exception:
        raise HTTPException(500, "Internal Server Error during prediction")
    
    class_idx = int(np.argmax(preds))
    letter = chr(class_idx + 65)
    conf = float(preds[class_idx])
    top3_idx = np.argsort(preds)[::-1][:3]
    top3 = [{"letter": chr(int(i) + 65), "confidence": round(float(preds[i]) * 100, 1)} for i in top3_idx]
    
    return {"letter": letter, "confidence": round(conf * 100, 1), "top3": top3}

class CifarPrediction(BaseModel):
    label: str
    confidence: float

class CifarResponse(BaseModel):
    label: str
    confidence: float
    top3: list[CifarPrediction]

@app.post("/predict/cifar", response_model=CifarResponse)
async def predict_cifar(file: UploadFile = File(...)):
    if not models["cifar"]:
        raise HTTPException(500, "CIFAR-10 model not loaded.")
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(400, "File must be an image")
    
    raw_bytes = await file.read()
    if len(raw_bytes) > 10 * 1024 * 1024:
        raise HTTPException(400, "Image too large. Max 10 MB.")
    
    try:
        arr = preprocess_cifar(raw_bytes)
        preds = run_inference(models["cifar"], arr)[0]
    except Exception:
        raise HTTPException(500, "Internal Server Error during prediction")
    
    cifar_classes = ['Airplane', 'Automobile', 'Bird', 'Cat', 'Deer', 
                     'Dog', 'Frog', 'Horse', 'Ship', 'Truck']
    
    class_idx = int(np.argmax(preds))
    label = cifar_classes[class_idx]
    conf = float(preds[class_idx])
    top3_idx = np.argsort(preds)[::-1][:3]
    top3 = [{"label": cifar_classes[int(i)], "confidence": round(float(preds[i]) * 100, 1)} for i in top3_idx]
    
    return {"label": label, "confidence": round(conf * 100, 1), "top3": top3}
