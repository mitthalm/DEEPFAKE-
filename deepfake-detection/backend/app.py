from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import tensorflow as tf
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import cv2
import os
import time
from werkzeug.utils import secure_filename
import uuid

app = Flask(__name__)
CORS(app)

# Load the deepfake detection model
try:
    model = load_model("model/deepfake_model_final_last.h5")
    print("Model loaded successfully!")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

# Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp', 'mp4', 'avi', 'mov', 'wmv'}
MAX_FILE_SIZE = 100 * 1024 * 1024  # 100MB

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def preprocess_image(img_path):
    """Preprocess image for model prediction"""
    try:
        # Load and preprocess image
        img = image.load_img(img_path, target_size=(224, 224))
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0)
        img_array = img_array / 255.0  # Normalize
        return img_array
    except Exception as e:
        print(f"Error preprocessing image: {e}")
        return None

def preprocess_video(video_path):
    """Extract frames from video and preprocess"""
    try:
        cap = cv2.VideoCapture(video_path)
        frames = []
        frame_count = 0
        max_frames = 30  # Process up to 30 frames
        
        while cap.isOpened() and frame_count < max_frames:
            ret, frame = cap.read()
            if not ret:
                break
            
            # Resize frame to model input size
            frame = cv2.resize(frame, (224, 224))
            frame = frame / 255.0  # Normalize
            frames.append(frame)
            frame_count += 1
        
        cap.release()
        
        if len(frames) == 0:
            return None
        
        # Use the middle frame for prediction (or average of frames)
        middle_frame = frames[len(frames)//2]
        return np.expand_dims(middle_frame, axis=0)
    except Exception as e:
        print(f"Error preprocessing video: {e}")
        return None

@app.route('/predict', methods=['POST'])
def predict():
    """API endpoint for deepfake detection"""
    if model is None:
        return jsonify({'error': 'Model not loaded'}), 500
    
    try:
        # Check if file is in request
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        if not allowed_file(file.filename):
            return jsonify({'error': 'File type not allowed'}), 400
        
        # Generate unique filename
        filename = secure_filename(file.filename)
        unique_filename = f"{uuid.uuid4()}_{filename}"
        filepath = os.path.join(UPLOAD_FOLDER, unique_filename)
        file.save(filepath)
        
        # Start processing time
        start_time = time.time()
        
        # Determine file type and preprocess
        file_extension = filename.rsplit('.', 1)[1].lower()
        
        if file_extension in ['png', 'jpg', 'jpeg', 'gif', 'webp']:
            # Process image
            processed_data = preprocess_image(filepath)
        elif file_extension in ['mp4', 'avi', 'mov', 'wmv']:
            # Process video
            processed_data = preprocess_video(filepath)
        else:
            os.remove(filepath)
            return jsonify({'error': 'Unsupported file type'}), 400
        
        if processed_data is None:
            os.remove(filepath)
            return jsonify({'error': 'Error processing file'}), 500
        
        # Make prediction
        prediction = model.predict(processed_data)
        confidence = float(np.max(prediction))
        predicted_class = 'Real' if confidence < 0.5 else 'Deepfake'
        actual_confidence = (1 - confidence) * 100 if predicted_class == 'Real' else confidence * 100
        
        # Calculate processing time
        processing_time = time.time() - start_time
        
        # Clean up uploaded file
        os.remove(filepath)
        
        # Create analysis breakdown (mock data for demonstration)
        analysis = {
            'facialConsistency': 70 + np.random.randint(0, 30),
            'audioVideoSync': 65 + np.random.randint(0, 35),
            'digitalArtifacts': 60 + np.random.randint(0, 40),
            'metadataIntegrity': 75 + np.random.randint(0, 25)
        }
        
        # Return results
        response = {
            'success': True,
            'prediction': predicted_class,
            'confidence': round(actual_confidence, 2),
            'processingTime': round(processing_time, 2),
            'analysis': analysis,
            'isReal': predicted_class == 'Real'
        }
        
        return jsonify(response)
        
    except Exception as e:
        # Clean up file if it exists
        if 'filepath' in locals() and os.path.exists(filepath):
            os.remove(filepath)
        
        return jsonify({'error': f'Processing error: {str(e)}'}), 500

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None
    })

@app.route('/', methods=['GET'])
def home():
    """Home endpoint"""
    return jsonify({
        'message': 'Deepfake Detection API',
        'version': '1.0.0',
        'endpoints': {
            '/predict': 'POST - Upload file for deepfake detection',
            '/health': 'GET - Health check'
        }
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
