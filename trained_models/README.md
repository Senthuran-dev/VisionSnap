# Original Trained Models (.keras)

This folder contains the original, full TensorFlow models trained from scratch (or fine-tuned).

### The Models Explained:
1. **MobileNetV2 (Universal Image Classifier):** 
   - **Architecture:** A deep, highly complex Transfer Learning model using ImageNet weights.
   - **Task:** Fine-tuned to classify 1,000 different objects.
   - **Input:** 224x224 RGB images.
2. **Character Recognizer (MNIST / EMNIST):**
   - **Architecture:** Custom VGG-style Convolutional Neural Networks (CNNs) trained from scratch.
   - **Task:** Recognizes handwritten digits (0-9) and letters (A-Z).
   - **Input:** 28x28 Grayscale images.
3. **CIFAR-10 CNN:**
   - **Architecture:** A custom VGG-style CNN trained entirely from scratch.
   - **Task:** Classifies 10 specific everyday objects (Airplanes, Cars, Birds, Cats, Deer, Dogs, Frogs, Horses, Ships, Trucks).
   - **Input:** 32x32 RGB images.

**Why are they kept here?**
1. **Proof of Work:** They serve as proof of the neural network architecture and training process.
2. **Future Retraining:** If we ever want to fine-tune the models on new data, we need these `.keras` files (which contain the optimizers and gradients).

**Why are they not in the `backend/` folder?**
To keep the production deployment extremely lightweight, the `backend/` folder only contains the highly optimized `.tflite` versions of these models. The FastAPI server uses `tflite-runtime` instead of the massive `tensorflow` library.
