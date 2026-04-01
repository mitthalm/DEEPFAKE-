import React from 'react';
import { CheckCircle, XCircle, AlertTriangle, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import styles from './ResultsPanel.module.css';

interface DetectionResult {
  isReal: boolean;
  confidence: number;
  processingTime: number;
  heatmapUrl?: string;
  analysis: {
    facialConsistency: number;
    audioVideoSync: number;
    digitalArtifacts: number;
    metadataIntegrity: number;
  };
}

interface ResultsPanelProps {
  result: DetectionResult | null;
  isProcessing: boolean;
}

const ResultsPanel: React.FC<ResultsPanelProps> = ({ result, isProcessing }) => {
  if (isProcessing) {
    return (
      <div className={styles.resultsPanel}>
        <div className={styles.processingCard}>
          <div className={styles.processingContent}>
            <div className={styles.spinner}></div>
            <div>
              <p className={styles.processingTitle}>Analyzing file...</p>
              <p className={styles.processingSubtitle}>Running deepfake detection algorithms</p>
            </div>
            <div className={styles.progressBar}>
              <div className={styles.progressBarLabels}>
                <span>Processing</span>
                <span>Neural Network Analysis</span>
              </div>
              <div className={styles.progressBarTrack}>
                <div className={styles.progressBarFill}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className={styles.resultsPanel}>
        <div className={styles.emptyState}>
          <AlertTriangle className={styles.emptyStateIcon} />
          <p className={styles.emptyStateText}>Upload a file and click "Analyze for Deepfake" to see results</p>
        </div>
      </div>
    );
  }

  const confidenceData = [
    { name: 'Real', value: result.isReal ? result.confidence : 100 - result.confidence },
    { name: 'Fake', value: result.isReal ? 100 - result.confidence : result.confidence }
  ];

  const analysisData = [
    { name: 'Facial Consistency', value: result.analysis.facialConsistency },
    { name: 'Audio-Video Sync', value: result.analysis.audioVideoSync },
    { name: 'Digital Artifacts', value: result.analysis.digitalArtifacts },
    { name: 'Metadata Integrity', value: result.analysis.metadataIntegrity }
  ];

  const COLORS = ['#10b981', '#ef4444'];

  return (
    <div className={styles.resultsPanel}>
      {/* Main Result Card */}
      <div className={styles.mainResultCard}>
        <div className={styles.resultHeader}>
          <div className={styles.resultHeaderLeft}>
            <div className={styles.resultIcon}>
              {result.isReal ? (
                <CheckCircle style={{ color: '#10b981', width: '3rem', height: '3rem' }} />
              ) : (
                <XCircle style={{ color: '#ef4444', width: '3rem', height: '3rem' }} />
              )}
            </div>
            <div>
              <h2 className={`${styles.resultTitle} ${result.isReal ? styles.real : styles.fake}`}>
                {result.isReal ? 'AUTHENTIC' : 'DEEPFAKE DETECTED'}
              </h2>
              <p className={styles.resultSubtitle}>
                Confidence: <span style={{ fontWeight: 'bold', color: 'white' }}>{result.confidence.toFixed(1)}%</span>
              </p>
            </div>
          </div>
          <div className={styles.processingTime}>
            <p className={styles.processingTimeLabel}>Processing Time</p>
            <p className={styles.processingTimeValue}>{result.processingTime.toFixed(2)}s</p>
          </div>
        </div>

        {/* Confidence Chart */}
        <div className={styles.chartsGrid}>
          <div>
            <h3 className={styles.chartTitle}>Confidence Distribution</h3>
            <div className={styles.chartContainer}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={confidenceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {confidenceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #374151' }}
                    labelStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className={styles.legend}>
              <div className={styles.legendItem}>
                <div className={`${styles.legendColor} ${styles.real}`}></div>
                <span>Real ({result.isReal ? result.confidence.toFixed(1) : (100 - result.confidence).toFixed(1)}%)</span>
              </div>
              <div className={styles.legendItem}>
                <div className={`${styles.legendColor} ${styles.fake}`}></div>
                <span>Fake ({result.isReal ? (100 - result.confidence).toFixed(1) : result.confidence.toFixed(1)}%)</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className={styles.chartTitle}>Analysis Breakdown</h3>
            <div className={styles.chartContainer}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analysisData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 10 }} angle={-45} textAnchor="end" height={60} />
                  <YAxis tick={{ fill: '#9ca3af' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #374151' }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey="value" fill="url(#colorGradient)" />
                  <defs>
                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0.8}/>
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Heatmap Visualization */}
      {result.heatmapUrl && (
        <div className={styles.heatmapCard}>
          <h3 className={styles.heatmapTitle}>
            <TrendingUp style={{ width: '1.5rem', height: '1.5rem' }} />
            <span>Detection Heatmap</span>
          </h3>
          <div className={styles.heatmapContainer}>
            <img 
              src={result.heatmapUrl} 
              alt="Detection heatmap showing manipulated regions" 
              className={styles.heatmapImage}
            />
            <div className={styles.heatmapOverlay}>
              <p className={styles.heatmapOverlayText}>Highlighted regions indicate potential manipulation</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsPanel;
