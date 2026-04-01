# AI Deepfake Detection System

A modern web application for detecting AI-generated deepfakes in images, videos, and audio files using your custom machine learning model.

## Features

- **Multi-format Support**: Analyze images (JPG, PNG, GIF, WebP), videos (MP4, AVI, MOV), and audio files (MP3, WAV)
- **Real-time Analysis**: Fast processing with visual feedback and progress indicators
- **Confidence Visualization**: Interactive charts showing detection confidence and analysis breakdown
- **Detection History**: Track previous analyses with timestamps and results
- **Responsive Design**: Optimized for desktop and tablet devices
- **Modern UI**: Dark theme with neon accents, glassmorphism effects, and smooth animations
- **Custom Model Integration**: Uses your TensorFlow deepfake detection model
- **Logo Integration**: Displays your custom logo in the navbar

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: CSS Modules with custom dark theme
- **Icons**: Lucide React
- **Charts**: Recharts for data visualization
- **Backend**: Flask with TensorFlow
- **Model**: Your custom deepfake detection model (deepfake_model_final_last.h5)

## Project Structure

```
deepfake-detection/
├── backend/
│   ├── model/
│   │   └── deepfake_model_final_last.h5    # Your model file
│   ├── app.py                              # Full backend with TensorFlow
│   ├── simple_app.py                        # Mock backend for testing
│   ├── requirements.txt                      # Backend dependencies
│   └── README.md                           # Backend documentation
├── public/
│   └── deepfake-logo.webp                   # Your logo file
├── src/
│   ├── components/
│   │   ├── FileUpload.tsx                  # File upload component
│   │   ├── DetectionButton.tsx             # Analysis button
│   │   ├── ResultsPanel.tsx                # Results display
│   │   └── HistoryPanel.tsx                # History sidebar
│   ├── services/
│   │   └── api.ts                         # API integration
│   ├── styles/
│   │   ├── global.css                      # Global styles
│   │   └── components.module.css           # Component styles
│   └── App.tsx                            # Main application
└── README.md                                 # This file
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm installed
- Python 3.8+ installed
- Your model file: `deepfake_model_final_last.h5`
- Your logo file: `deepfake-logo.webp`

### Installation

1. **Clone the repository** (if applicable)

2. **Install Frontend Dependencies:**
   ```bash
   npm install
   ```

3. **Install Backend Dependencies:**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

4. **Verify Files:**
   - Model: `backend/model/deepfake_model_final_last.h5`
   - Logo: `public/deepfake-logo.webp`

### Running the Application

1. **Start Backend Server:**
   ```bash
   cd backend
   python simple_app.py    # For testing (mock detection)
   # OR
   python app.py          # With your actual model
   ```
   The backend will run on `http://localhost:5000`

2. **Start Frontend Development Server:**
   ```bash
   npm start
   ```
   The frontend will run on `http://localhost:3000`

3. **Access the Application:**
   Open `http://localhost:3000` in your browser

## Usage

1. **Upload a File**: Drag and drop or click to browse for an image, video, or audio file
2. **Analyze**: Click "Analyze for Deepfake" to start the detection process
3. **View Results**: See the authenticity prediction, confidence score, and detailed analysis
4. **Check History**: View previous detections in the history panel

## Model Integration

### Using Your TensorFlow Model

1. **Install TensorFlow:**
   ```bash
   cd backend
   pip install tensorflow-cpu
   ```

2. **Run Full Backend:**
   ```bash
   python app.py
   ```

The backend will automatically:
- Load your model from `model/deepfake_model_final_last.h5`
- Preprocess uploaded images/videos
- Run predictions using your model
- Return results with confidence scores

### Model Input Requirements

- **Images**: Resized to 224x224 pixels
- **Videos**: Frames extracted and resized to 224x224
- **Format**: RGB normalized (0-1 range)

## API Integration

### Frontend-Backend Communication

The frontend communicates with the backend via:

- **Endpoint**: `POST http://localhost:5000/predict`
- **Format**: multipart/form-data
- **Response**: JSON with prediction results

### API Response Format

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

## Customization

### Logo Customization

1. Replace `public/deepfake-logo.webp` with your logo
2. Recommended size: 32x32 pixels
3. Format: WebP, PNG, or JPG

### Color Scheme

The application uses a dark theme with neon accents (defined in `src/styles/global.css`):
- `--dark-bg`: #0f172a (main background)
- `--dark-surface`: #1e293b (card backgrounds)
- `--neon-blue`: #00d4ff (primary accent)
- `--neon-purple`: #a855f7 (secondary accent)
- `--neon-teal`: #14b8a6 (tertiary accent)

### Styling

The application uses CSS Modules instead of Tailwind CSS:
- Global styles: `src/styles/global.css`
- Component styles: `src/styles/components.module.css`
- Component-specific: Individual `.module.css` files

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` directory.

## Troubleshooting

### Backend Issues

1. **TensorFlow Installation:**
   ```bash
   pip install tensorflow-cpu
   ```

2. **Model Loading:**
   - Verify model file path: `backend/model/deepfake_model_final_last.h5`
   - Check model file integrity

3. **Dependencies:**
   ```bash
   pip install -r backend/requirements.txt
   ```

### Frontend Issues

1. **Dependencies:**
   ```bash
   npm install
   ```

2. **API Connection:**
   - Ensure backend is running on port 5000
   - Check browser console for CORS errors

3. **Styling:**
   - Clear browser cache
   - Verify CSS files are loading correctly

## Development

### Adding New Features

1. **Frontend**: Update React components in `src/components/`
2. **Backend**: Modify API endpoints in `backend/app.py`
3. **Styling**: Update CSS files in `src/styles/`

### Testing

- Use `backend/simple_app.py` for frontend testing without TensorFlow
- Mock responses provide realistic data for UI testing

## License

© 2024 Deepfake Detection System. All rights reserved.

## Support

For technical support or questions about the deepfake detection model integration, please refer to the backend documentation in `backend/README.md`.
