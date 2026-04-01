"""
Script to run the backend server with proper environment setup
"""
import subprocess
import sys
import os

def install_requirements():
    """Install required packages"""
    print("Installing backend requirements...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        print("Requirements installed successfully!")
    except subprocess.CalledProcessError as e:
        print(f"Error installing requirements: {e}")
        return False
    return True

def start_server():
    """Start the Flask server"""
    print("Starting Deepfake Detection Backend Server...")
    print("Server will run on: http://localhost:5000")
    print("Available endpoints:")
    print("  - POST /predict - Upload file for deepfake detection")
    print("  - GET /health - Health check")
    print("  - GET / - API information")
    print("\nPress Ctrl+C to stop the server")
    
    try:
        from app import app
        app.run(debug=True, host='0.0.0.0', port=5000)
    except ImportError as e:
        print(f"Error importing app: {e}")
        print("Make sure all requirements are installed and the model file exists")
        return False
    except Exception as e:
        print(f"Error starting server: {e}")
        return False

if __name__ == "__main__":
    # Check if model file exists
    model_path = "model/deepfake_model_final_last.h5"
    if not os.path.exists(model_path):
        print(f"Error: Model file not found at {model_path}")
        print("Please make sure your model file is in the backend/model/ directory")
        sys.exit(1)
    
    # Install requirements and start server
    if install_requirements():
        start_server()
    else:
        print("Failed to install requirements. Please install them manually:")
        print("pip install -r requirements.txt")
        sys.exit(1)
