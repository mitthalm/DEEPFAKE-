# Deepfake Detection Backend

Backend API server for the Deepfake Detection System using Flask and TensorFlow.

## Setup Instructions

### Prerequisites
- Python 3.8+
- Your deepfake model file: `deepfake_model_final_last.h5`

### Installation

1. **Install Dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Place Model File:**
   - Put your `deepfake_model_final_last.h5` file in the `model/` directory
   - The directory structure should be:
     ```
     backend/
     ├── model/
     │   └── deepfake_model_final_last.h5
     ├── app.py
     ├── simple_app.py
     └── requirements.txt
     ```

### Running the Server

#### Option 1: With TensorFlow Integration (Full Version)
```bash
python app.py
```

#### Option 2: Mock Version (For Testing)
```bash
python simple_app.py
```

The server will start on `http://localhost:5000`

## API Endpoints

### POST /predict
Upload a file for deepfake detection.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: file (image/video)

**Response:**
```json
{
  "success": true,
  "prediction": "Real" | "Deepfake",
  "confidence": 85.5,
  "processingTime": 1.23,
  "isReal": true,
  "analysis": {
    "facialConsistency": 78,
    "audioVideoSync": 82,
    "digitalArtifacts": 65,
    "metadataIntegrity": 90
  }
}
```

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "model_loaded": true
}
```

### GET /
API information endpoint.

## Model Integration

To integrate your actual TensorFlow model:

1. **Install TensorFlow:**
   ```bash
   pip install tensorflow-cpu
   ```

2. **Use the Full App:**
   - Run `python app.py` instead of `simple_app.py`
   - The app will automatically load your model from `model/deepfake_model_final_last.h5`

3. **Model Loading Code:**
   ```python
   from tensorflow.keras.models import load_model
   model = load_model("model/deepfake_model_final_last.h5")
   ```

## Supported File Types

**Images:** PNG, JPG, JPEG, GIF, WebP
**Videos:** MP4, AVI, MOV, WMV

**Maximum File Size:** 100MB

## Frontend Integration

The frontend is configured to send requests to:
- Endpoint: `http://localhost:5000/predict`
- Method: POST
- Format: multipart/form-data

## Troubleshooting

### TensorFlow Installation Issues
If you encounter TensorFlow installation issues:
1. Use `tensorflow-cpu` instead of `tensorflow`
2. Try different TensorFlow versions (2.10.0, 2.12.0)
3. Ensure Python version compatibility

### Model Loading Issues
1. Verify model file path: `model/deepfake_model_final_last.h5`
2. Check model file integrity
3. Ensure TensorFlow version compatibility

### CORS Issues
The backend includes CORS support for frontend integration. If you encounter CORS errors, ensure:
- Backend is running on port 5000
- Frontend is making requests to `http://localhost:5000`

## Development

### Adding New Features
1. Update the `preprocess_image()` and `preprocess_video()` functions
2. Modify the prediction logic in the `/predict` endpoint
3. Add new analysis metrics to the response

### Testing
Use the mock version (`simple_app.py`) for frontend testing without TensorFlow dependencies.
