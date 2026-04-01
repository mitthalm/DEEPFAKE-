import React from 'react';
import { CheckCircle, XCircle, TrendingUp, Shield, Zap } from 'lucide-react';
import styles from './PremiumResults.module.css';

interface PremiumResultsProps {
  result: {
    isReal: boolean;
    confidence: number;
    processingTime: number;
    analysis: {
      facialConsistency: number;
      audioVideoSync: number;
      digitalArtifacts: number;
      metadataIntegrity: number;
    };
  } | null;
  isProcessing: boolean;
}

const PremiumResults: React.FC<PremiumResultsProps> = ({ result, isProcessing }) => {
  if (isProcessing) {
    return (
      <div className={styles.resultsContainer}>
        <div className={`${styles.premiumCard} ${styles.processingCard}`}>
          <div className={styles.processingContent}>
            <div className={styles.processingIcon}>
              <div className={styles.spinner}></div>
            </div>
            <div className={styles.processingText}>
              <h3 className={styles.processingTitle}>Analyzing with AI</h3>
              <p className={styles.processingSubtitle}>Our advanced algorithms are processing your file...</p>
            </div>
            <div className={styles.processingMetrics}>
              <div className={styles.metric}>
                <span className={styles.metricLabel}>Scanning</span>
                <div className={styles.metricBar}>
                  <div className={styles.metricFill} style={{ width: '75%' }}></div>
                </div>
              </div>
              <div className={styles.metric}>
                <span className={styles.metricLabel}>Analysis</span>
                <div className={styles.metricBar}>
                  <div className={styles.metricFill} style={{ width: '50%' }}></div>
                </div>
              </div>
              <div className={styles.metric}>
                <span className={styles.metricLabel}>Verification</span>
                <div className={styles.metricBar}>
                  <div className={styles.metricFill} style={{ width: '25%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className={styles.resultsContainer}>
        <div className={`${styles.premiumCard} ${styles.emptyCard}`}>
          <div className={styles.emptyContent}>
            <Shield className={styles.emptyIcon} />
            <h3 className={styles.emptyTitle}>Ready to Analyze</h3>
            <p className={styles.emptySubtitle}>
              Upload an image or video to start the deepfake detection analysis
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.resultsContainer}>
      <div className={`${styles.premiumCard} ${styles.resultCard}`}>
        {/* Result Header */}
        <div className={styles.resultHeader}>
          <div className={styles.resultLeft}>
            <div className={`${styles.resultIcon} ${result.isReal ? styles.realIcon : styles.fakeIcon}`}>
              {result.isReal ? (
                <CheckCircle />
              ) : (
                <XCircle />
              )}
            </div>
            <div className={styles.resultText}>
              <h2 className={`${styles.resultTitle} ${result.isReal ? styles.realTitle : styles.fakeTitle}`}>
                {result.isReal ? 'AUTHENTIC' : 'DEEPFAKE DETECTED'}
              </h2>
              <p className={styles.resultSubtitle}>
                AI Analysis Complete
              </p>
            </div>
          </div>
          <div className={styles.resultMeta}>
            <div className={styles.processingTime}>
              <Zap className={styles.metaIcon} />
              <span className={styles.metaText}>{result.processingTime.toFixed(2)}s</span>
            </div>
          </div>
        </div>

        {/* Confidence Score */}
        <div className={styles.confidenceSection}>
          <h3 className={styles.sectionTitle}>Confidence Score</h3>
          <div className={styles.confidenceDisplay}>
            <div className={styles.confidenceValue}>
              <span className={styles.confidenceNumber}>{result.confidence.toFixed(1)}%</span>
              <div className={styles.confidenceBar}>
                <div 
                  className={`${styles.confidenceFill} ${result.isReal ? styles.realFill : styles.fakeFill}`}
                  style={{ width: `${result.confidence}%` }}
                ></div>
              </div>
            </div>
            <div className={styles.confidenceLabel}>
              {result.isReal ? 'High Confidence - Authentic Content' : 'Warning - AI Generated'}
            </div>
          </div>
        </div>

        {/* Analysis Breakdown */}
        <div className={styles.analysisSection}>
          <h3 className={styles.sectionTitle}>Detailed Analysis</h3>
          <div className={styles.analysisGrid}>
            <div className={styles.analysisItem}>
              <div className={styles.analysisHeader}>
                <TrendingUp className={styles.analysisIcon} />
                <span className={styles.analysisTitle}>Facial Consistency</span>
              </div>
              <div className={styles.analysisBar}>
                <div 
                  className={styles.analysisFill}
                  style={{ width: `${result.analysis.facialConsistency}%` }}
                ></div>
              </div>
              <span className={styles.analysisValue}>{result.analysis.facialConsistency}%</span>
            </div>

            <div className={styles.analysisItem}>
              <div className={styles.analysisHeader}>
                <TrendingUp className={styles.analysisIcon} />
                <span className={styles.analysisTitle}>Digital Artifacts</span>
              </div>
              <div className={styles.analysisBar}>
                <div 
                  className={styles.analysisFill}
                  style={{ width: `${result.analysis.digitalArtifacts}%` }}
                ></div>
              </div>
              <span className={styles.analysisValue}>{result.analysis.digitalArtifacts}%</span>
            </div>

            <div className={styles.analysisItem}>
              <div className={styles.analysisHeader}>
                <TrendingUp className={styles.analysisIcon} />
                <span className={styles.analysisTitle}>Metadata Integrity</span>
              </div>
              <div className={styles.analysisBar}>
                <div 
                  className={styles.analysisFill}
                  style={{ width: `${result.analysis.metadataIntegrity}%` }}
                ></div>
              </div>
              <span className={styles.analysisValue}>{result.analysis.metadataIntegrity}%</span>
            </div>

            <div className={styles.analysisItem}>
              <div className={styles.analysisHeader}>
                <TrendingUp className={styles.analysisIcon} />
                <span className={styles.analysisTitle}>Processing Quality</span>
              </div>
              <div className={styles.analysisBar}>
                <div 
                  className={styles.analysisFill}
                  style={{ width: `${result.analysis.audioVideoSync}%` }}
                ></div>
              </div>
              <span className={styles.analysisValue}>{result.analysis.audioVideoSync}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumResults;
