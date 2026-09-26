# Original Trained Models (.keras)

This folder contains the original, full TensorFlow models trained from scratch (or fine-tuned). 

**Why are they kept here?**
1. **Proof of Work:** They serve as proof of the neural network architecture and training process.
2. **Future Retraining:** If we ever want to fine-tune the models on new data, we need these `.keras` files (which contain the optimizers and gradients).

**Why are they not in the `backend/` folder?**
To keep the production deployment extremely lightweight, the `backend/` folder only contains the highly optimized `.tflite` versions of these models. The FastAPI server uses `tflite-runtime` instead of the massive `tensorflow` library.
