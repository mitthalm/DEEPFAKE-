export const analyzeFile = async (file: File): Promise<DetectionResponse> => {
  // Simulate API processing time
  await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000));

  // Generate mock detection results
  const isReal = Math.random() > 0.4; // 60% chance of being real
  const confidence = 70 + Math.random() * 25; // 70-95% confidence

  const mockResponse: DetectionResponse = {
    success: true,
    prediction: isReal ? 'Real' : 'Deepfake',
    confidence: Math.round(confidence * 100) / 100,
    processingTime: 1.5 + Math.random() * 2,
    isReal: isReal,
    analysis: {
      facialConsistency: 60 + Math.random() * 35,
      audioVideoSync: file.type.includes('video') ? 50 + Math.random() * 40 : 0,
      digitalArtifacts: 20 + Math.random() * 60,
      metadataIntegrity: 40 + Math.random() * 50
    }
  };

  return mockResponse;
};

export const getHealthStatus = async (): Promise<{ status: string; model_loaded: boolean }> => {
  // Mock health status
  return {
    status: 'healthy',
    model_loaded: true
  };
};

export interface DetectionResponse {
  success: boolean;
  prediction: 'Real' | 'Deepfake';
  confidence: number;
  processingTime: number;
  isReal: boolean;
  analysis: {
    facialConsistency: number;
    audioVideoSync: number;
    digitalArtifacts: number;
    metadataIntegrity: number;
  };
}
