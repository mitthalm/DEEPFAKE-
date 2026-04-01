import React from 'react';
import { AlertCircle } from 'lucide-react';
import styles from './ScanCounter.module.css';

interface ScanCounterProps {
  usedScans: number;
  totalScans: number;
  onUpgradeClick: () => void;
}

const ScanCounter: React.FC<ScanCounterProps> = ({ usedScans, totalScans, onUpgradeClick }) => {
  const remainingScans = totalScans - usedScans;
  const isWarning = remainingScans <= 1;
  const isLimitReached = remainingScans <= 0;

  return (
    <div className={`${styles.scanCounter} ${isWarning ? styles.warning : ''} ${isLimitReached ? styles.limitReached : ''}`}>
      <div className={styles.counterContent}>
        <div className={styles.counterInfo}>
          <AlertCircle className={styles.counterIcon} />
          <span className={styles.counterText}>
            {isLimitReached ? 'Scan limit reached' : `${remainingScans} scans remaining`}
          </span>
        </div>
        
        <div className={styles.counterDetails}>
          <span className={styles.counterNumber}>
            {usedScans}/{totalScans}
          </span>
          <span className={styles.counterLabel}>free scans</span>
        </div>
      </div>
      
      {isLimitReached && (
        <button className={styles.upgradeButton} onClick={onUpgradeClick}>
          Upgrade Plan
        </button>
      )}
    </div>
  );
};

export default ScanCounter;
