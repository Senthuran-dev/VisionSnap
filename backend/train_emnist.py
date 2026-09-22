import tensorflow as tf
import tensorflow_datasets as tfds
import os

# Ensure model directory exists
MODEL_DIR = os.path.join(os.path.dirname(__file__), 'models')
os.makedirs(MODEL_DIR, exist_ok=True)

print("Downloading and preparing EMNIST letters dataset...")
(ds_train, ds_test), ds_info = tfds.load(
    'emnist/letters',
    split=['train', 'test'],
    shuffle_files=True,
    as_supervised=True,
    with_info=True,
)

def normalize_img(image, label):
    # EMNIST letters are transposed (rotated and flipped). We transpose them back to normal orientation.
    # The web canvas draws normally, so we need the model to train on normally oriented images.
    # Transposing swaps rows and columns, correcting the EMNIST orientation.
    image = tf.transpose(image, [1, 0, 2])
    image = tf.cast(image, tf.float32) / 255.0
    label = label - 1 # Shift labels from 1-26 to 0-25
    return image, label

# Batch and prefetch
batch_size = 128
ds_train = ds_train.map(normalize_img, num_parallel_calls=tf.data.AUTOTUNE)
ds_train = ds_train.cache().shuffle(10000).batch(batch_size).prefetch(tf.data.AUTOTUNE)

ds_test = ds_test.map(normalize_img, num_parallel_calls=tf.data.AUTOTUNE)
ds_test = ds_test.batch(batch_size).cache().prefetch(tf.data.AUTOTUNE)

print("Building model...")
model = tf.keras.models.Sequential([
  tf.keras.layers.Conv2D(32, kernel_size=(3, 3), activation='relu', input_shape=(28, 28, 1)),
  tf.keras.layers.MaxPooling2D(pool_size=(2, 2)),
  tf.keras.layers.Conv2D(64, kernel_size=(3, 3), activation='relu'),
  tf.keras.layers.MaxPooling2D(pool_size=(2, 2)),
  tf.keras.layers.Flatten(),
  tf.keras.layers.Dropout(0.5),
  tf.keras.layers.Dense(26, activation='softmax')
])

model.compile(
    optimizer='adam',
    loss='sparse_categorical_crossentropy',
    metrics=['accuracy'],
)

print("Training model (2 epochs)...")
model.fit(
    ds_train,
    epochs=2,
    validation_data=ds_test,
)

model_path = os.path.join(MODEL_DIR, "emnist_model.keras")
model.save(model_path)
print(f"Model saved to {model_path}")
