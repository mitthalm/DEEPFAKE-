import React from 'react';
import { Loader2, Brain } from 'lucide-react';
import styles from './DetectionButton.module.css';

interface DetectionButtonProps {
  isProcessing: boolean;
  hasFile: boolean;
  onDetect: () => void;
}

const DetectionButton: React.FC<DetectionButtonProps> = ({ isProcessing, hasFile, onDetect }) => {
  return (
    <div className={styles.detectionButton}>
      <button
        onClick={onDetect}
        disabled={!hasFile || isProcessing}
        className={styles.button}
      >
        {isProcessing ? (
          <div className={styles.buttonContent}>
            <Loader2 className={styles.spinningIcon} />
            <span>Analyzing...</span>
          </div>
        ) : (
          <div className={styles.buttonContent}>
            <Brain />
            <span>Analyze for Deepfake</span>
          </div>
        )}
      </button>
    </div>
  );
};

export default DetectionButton;
