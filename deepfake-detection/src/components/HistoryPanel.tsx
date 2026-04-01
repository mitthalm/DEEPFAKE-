import React from 'react';
import { Clock, FileText, Image, Video, Music, CheckCircle, XCircle } from 'lucide-react';
import styles from './HistoryPanel.module.css';

interface HistoryItem {
  id: string;
  fileName: string;
  fileType: string;
  timestamp: Date;
  result: {
    isReal: boolean;
    confidence: number;
  };
}

interface HistoryPanelProps {
  history: HistoryItem[];
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history }) => {
  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) return <Image className="w-4 h-4" />;
    if (fileType.startsWith('video/')) return <Video className="w-4 h-4" />;
    if (fileType.startsWith('audio/')) return <Music className="w-4 h-4" />;
    return <FileText className="w-4 h-4" />;
  };

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className={styles.historyPanel}>
      <div className={styles.historyHeader}>
        <h3 className={styles.historyTitle}>
          <Clock className="w-5 h-5" />
          <span>Detection History</span>
        </h3>
        <span className={styles.historyCount}>{history.length} items</span>
      </div>

      {history.length === 0 ? (
        <div className={styles.historyEmpty}>
          <FileText className="w-12 h-12" />
          <p>No detection history yet</p>
          <p>Analyzed files will appear here</p>
        </div>
      ) : (
        <div className={styles.historyList}>
          {history.map((item) => (
            <div
              key={item.id}
              className={styles.historyItem}
            >
              <div className={styles.historyItemLeft}>
                <div className={styles.historyFileIcon}>
                  {getFileIcon(item.fileType)}
                </div>
                <div>
                  <p className={styles.historyFileName}>{item.fileName}</p>
                  <p className={styles.historyTimestamp}>{formatDate(item.timestamp)}</p>
                </div>
              </div>
              
              <div className={styles.historyResult}>
                <div className={styles.historyResultStatus}>
                  {item.result.isReal ? (
                    <CheckCircle className="w-4 h-4" style={{ color: '#10b981' }} />
                  ) : (
                    <XCircle className="w-4 h-4" style={{ color: '#ef4444' }} />
                  )}
                  <span className={item.result.isReal ? styles.real : styles.fake}>
                    {item.result.isReal ? 'Real' : 'Fake'}
                  </span>
                </div>
                <p className={styles.historyResultConfidence}>{item.result.confidence.toFixed(1)}% confidence</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryPanel;
