"""
Simplified Flask app for deepfake detection
Works with basic Python packages
"""
from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import time
import uuid
from werkzeug.utils import secure_filename

app = Flask(__name__)
CORS(app)

# Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp', 'mp4', 'avi', 'mov', 'wmv'}
MAX_FILE_SIZE = 100 * 1024 * 1024  # 100MB

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def mock_deepfake_detection(filename):
    """Mock deepfake detection - replace with actual model loading"""
    import random
    
    # Simulate processing time
    time.sleep(1 + random.random() * 2)
    
    # Generate mock prediction
    is_real = random.random() > 0.5
    confidence = 70 + random.random() * 30
    
    # Create analysis breakdown
    analysis = {
        'facialConsistency': 60 + random.randint(0, 40),
        'audioVideoSync': 60 + random.randint(0, 40),
        'digitalArtifacts': 60 + random.randint(0, 40),
        'metadataIntegrity': 60 + random.randint(0, 40)
    }
    
    return {
        'success': True,
        'prediction': 'Real' if is_real else 'Deepfake',
        'confidence': round(confidence, 2),
        'processingTime': round(1 + random.random() * 2, 2),
        'analysis': analysis,
        'isReal': is_real
    }

@app.route('/predict', methods=['POST'])
def predict():
    """API endpoint for deepfake detection"""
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
        
        # Perform mock detection (replace with actual model)
        result = mock_deepfake_detection(filename)
        
        # Clean up uploaded file
        os.remove(filepath)
        
        return jsonify(result)
        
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
        'model_loaded': True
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
    print("Starting Deepfake Detection Backend Server...")
    print("Server will run on: http://localhost:5000")
    print("Available endpoints:")
    print("  - POST /predict - Upload file for deepfake detection")
    print("  - GET /health - Health check")
    print("  - GET / - API information")
    print("\nNote: Using mock detection. Replace mock_deepfake_detection() with actual model loading.")
    print("\nPress Ctrl+C to stop the server")
    
    app.run(debug=True, host='0.0.0.0', port=5000)
