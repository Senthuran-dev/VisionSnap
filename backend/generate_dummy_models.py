import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense, Dropout, GlobalAveragePooling2D
from tensorflow.keras.applications import MobileNetV2
import os

os.makedirs('models', exist_ok=True)

# 1. Dummy MNIST Model
model_mnist = Sequential([
    Conv2D(32, (3,3), activation='relu', input_shape=(28,28,1)),
    MaxPooling2D(2,2),
    Dropout(0.25),
    Conv2D(64, (3,3), activation='relu'),
    MaxPooling2D(2,2),
    Flatten(),
    Dense(128, activation='relu'),
    Dense(10, activation='softmax')
])
model_mnist.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
model_mnist.save('models/mnist_model.h5')
print("Dummy MNIST model saved.")

# 2. Dummy MobileNetV2 Model (Cats vs Dogs)
base_model = MobileNetV2(weights=None, include_top=False, input_shape=(224,224,3))
model_catdog = Sequential([
    base_model,
    GlobalAveragePooling2D(),
    Dense(128, activation='relu'),
    Dense(1, activation='sigmoid')
])
model_catdog.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
model_catdog.save('models/mobilenet_cats_dogs.h5')
print("Dummy MobileNetV2 model saved.")
