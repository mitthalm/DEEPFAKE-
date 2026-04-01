import React, { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';
import MinimalNavbar from './components/MinimalNavbar';
import PremiumFileUpload from './components/PremiumFileUpload';
import PremiumResults from './components/PremiumResults';
import ScanCounter from './components/ScanCounter';
import MinimalSubscriptionModal from './components/MinimalSubscriptionModal';
import FeedbackModal from './components/FeedbackModal';
import { analyzeFile } from './services/api';
import styles from './styles/components.module.css';

interface DetectionResult {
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

interface ScanHistory {
  id: string;
  fileName: string;
  fileType: string;
  result: {
    isReal: boolean;
    confidence: number;
    prediction: string;
  };
  timestamp: Date;
}

interface FeedbackData {
  userId: string;
  userEmail: string;
  result: DetectionResult;
  feedback: 'yes' | 'no';
  comment?: string;
  timestamp: Date;
  fileName: string;
}

function App() {
  // Scan related state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [usedScans, setUsedScans] = useState(0);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [scanHistory, setScanHistory] = useState<ScanHistory[]>([]);
  
  const FREE_SCAN_LIMIT = 5;

  // Load data from localStorage on mount
  useEffect(() => {
    const savedScans = localStorage.getItem('usedScans');
    if (savedScans) {
      setUsedScans(parseInt(savedScans));
    }

    const savedHistory = localStorage.getItem('scanHistory');
    if (savedHistory) {
      const history = JSON.parse(savedHistory);
      setScanHistory(history.map((item: any) => ({
        ...item,
        timestamp: new Date(item.timestamp)
      })));
    }
  }, []);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setResult(null);
  };

  const handleDetect = async () => {
    if (!selectedFile || isProcessing) return;

    // Check if user has scans available
    if (usedScans >= FREE_SCAN_LIMIT) {
      setShowSubscriptionModal(true);
      return;
    }

    setIsProcessing(true);
    try {
      const detectionResult = await analyzeFile(selectedFile);
      setResult(detectionResult);

      // Add to scan history
      const historyItem: ScanHistory = {
        id: Date.now().toString(),
        fileName: selectedFile.name,
        fileType: selectedFile.type,
        result: {
          isReal: detectionResult.isReal,
          confidence: detectionResult.confidence,
          prediction: detectionResult.prediction
        },
        timestamp: new Date()
      };

      const newHistory = [historyItem, ...scanHistory.slice(0, 9)];
      setScanHistory(newHistory);
      localStorage.setItem('scanHistory', JSON.stringify(newHistory));

      // Increment scan count
      const newScanCount = usedScans + 1;
      setUsedScans(newScanCount);
      localStorage.setItem('usedScans', newScanCount.toString());

      // Show feedback modal after successful scan
      setTimeout(() => {
        setShowFeedbackModal(true);
      }, 1000);

    } catch (error) {
      console.error('Detection failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFeedbackSubmit = (feedback: 'yes' | 'no', comment?: string) => {
    if (!result) return;

    const feedbackData: FeedbackData = {
      userId: 'anonymous',
      userEmail: 'anonymous@user.com',
      result,
      feedback,
      comment,
      timestamp: new Date(),
      fileName: selectedFile?.name || 'unknown'
    };

    // Save feedback to localStorage (in production, this would be sent to backend)
    const existingFeedback = localStorage.getItem('feedbackData');
    const feedbackArray = existingFeedback ? JSON.parse(existingFeedback) : [];
    feedbackArray.push(feedbackData);
    localStorage.setItem('feedbackData', JSON.stringify(feedbackArray));

    setShowFeedbackModal(false);
  };

  const handlePlanSelect = (planId: string) => {
    // Handle subscription logic here
    console.log('Selected plan:', planId);
    setShowSubscriptionModal(false);
    
    // Save subscription status
    localStorage.setItem('subscriptionStatus', planId);
  };

  const handleGoToDashboard = () => {
    setShowSubscriptionModal(false);
    // Navigate to dashboard if needed
  };

  const remainingScans = FREE_SCAN_LIMIT - usedScans;
  const isScanLimitReached = remainingScans <= 0;

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--primary-bg)' }}>
      {/* Navbar */}
      <MinimalNavbar 
        currentPage="scan"
        userRole={null}
        onLogout={() => {}}
      />

      {/* Main Content */}
      <main className={styles.mainContent}>
        <div className="container">
          {/* Scan Counter */}
          <div className={styles.uploadSection}>
            <ScanCounter
              usedScans={usedScans}
              totalScans={FREE_SCAN_LIMIT}
              onUpgradeClick={() => setShowSubscriptionModal(true)}
            />
          </div>

          {/* Upload Section */}
          <div className={styles.uploadSection}>
            <div className="text-center mb-8">
              <h2 className={styles.sectionTitle}>Upload Content for Analysis</h2>
              <p className={styles.sectionDescription}>
                Our advanced AI algorithms analyze images and videos to detect digital manipulation 
                and verify content authenticity using state-of-the-art deepfake detection technology.
              </p>
            </div>

            <PremiumFileUpload 
              onFileSelect={handleFileSelect} 
              isProcessing={isProcessing}
              isDisabled={isScanLimitReached}
            />

            {/* Detection Button */}
            {!isScanLimitReached && (
              <div className={styles.detectionButton}>
                <button
                  onClick={handleDetect}
                  disabled={!selectedFile || isProcessing}
                  className="minimal-button primary"
                >
                  {isProcessing ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div className="spinner" style={{ width: '20px', height: '20px', border: '2px solid #000', borderTop: '2px solid transparent' }}></div>
                      <span>Analyzing...</span>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <Zap size={20} />
                      <span>Analyze for Deepfake</span>
                    </div>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Results Panel */}
          <PremiumResults 
            result={result} 
            isProcessing={isProcessing}
          />
        </div>
      </main>

      {/* Subscription Modal */}
      <MinimalSubscriptionModal
        isOpen={showSubscriptionModal}
        onClose={() => setShowSubscriptionModal(false)}
        onPlanSelect={handlePlanSelect}
        onGoToDashboard={handleGoToDashboard}
      />

      {/* Feedback Modal */}
      <FeedbackModal
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
        result={result || { isReal: false, confidence: 0, prediction: 'Unknown' }}
        onSubmit={handleFeedbackSubmit}
      />

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerContent}>
            <div className={styles.footerInfo}>
              <p>
                © 2024 DEEPfakeAI. Powered by advanced machine learning models.
              </p>
            </div>
            <div className={styles.footerStats}>
              <span>Premium AI Service</span>
              <span>•</span>
              <span>99.9% Accuracy</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
