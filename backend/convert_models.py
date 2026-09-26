import os
import urllib.request
import tensorflow as tf

def convert_custom_models():
    model_dir = os.path.join(os.path.dirname(__file__), "models")
    models_to_convert = ["mnist_model", "emnist_model", "cifar10_model"]
    
    for name in models_to_convert:
        keras_path = os.path.join(model_dir, f"{name}.keras")
        tflite_path = os.path.join(model_dir, f"{name}.tflite")
        
        if os.path.exists(keras_path):
            print(f"Converting {name}.keras to TFLite...")
            model = tf.keras.models.load_model(keras_path)
            
            # Export to SavedModel first to avoid Keras 3 TFLite compiler bug
            temp_dir = os.path.join(model_dir, f"temp_{name}")
            model.export(temp_dir)
            
            converter = tf.lite.TFLiteConverter.from_saved_model(temp_dir)
            tflite_model = converter.convert()
            with open(tflite_path, "wb") as f:
                f.write(tflite_model)
            print(f"Successfully created {tflite_path}")
            
            import shutil
            shutil.rmtree(temp_dir)
        else:
            print(f"Warning: {keras_path} not found.")

def create_mobilenet():
    print("Downloading and converting MobileNetV2 to TFLite...")
    model_dir = os.path.join(os.path.dirname(__file__), "models")
    tflite_path = os.path.join(model_dir, "mobilenet_v2.tflite")
    
    model = tf.keras.applications.MobileNetV2(weights="imagenet")
    
    # Export to SavedModel first to avoid Keras 3 TFLite compiler bug
    temp_dir = os.path.join(model_dir, "temp_mobilenet_v2")
    model.export(temp_dir)
    
    converter = tf.lite.TFLiteConverter.from_saved_model(temp_dir)
    tflite_model = converter.convert()
    
    with open(tflite_path, "wb") as f:
        f.write(tflite_model)
    print(f"Successfully created {tflite_path}")
    
    import shutil
    shutil.rmtree(temp_dir)
    
    print("Downloading ImageNet labels...")
    url = "https://storage.googleapis.com/download.tensorflow.org/data/ImageNetLabels.txt"
    labels_path = os.path.join(model_dir, "imagenet_labels.txt")
    
    try:
        urllib.request.urlretrieve(url, labels_path)
        print(f"Successfully downloaded {labels_path}")
    except Exception as e:
        print(f"Failed to download labels: {e}")

if __name__ == "__main__":
    convert_custom_models()
    create_mobilenet()
    print("All conversions complete!")
