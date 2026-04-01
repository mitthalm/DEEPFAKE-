import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, MessageSquare, X } from 'lucide-react';
import styles from './FeedbackModal.module.css';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: {
    isReal: boolean;
    confidence: number;
    prediction: string;
  };
  onSubmit: (feedback: 'yes' | 'no', comment?: string) => void;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ 
  isOpen, 
  onClose, 
  result,
  onSubmit 
}) => {
  const [selectedFeedback, setSelectedFeedback] = useState<'yes' | 'no' | null>(null);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    if (!selectedFeedback) return;

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
      onSubmit(selectedFeedback, comment || undefined);
      onClose();
    } catch (error) {
      console.error('Failed to submit feedback:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFeedbackSelect = (feedback: 'yes' | 'no') => {
    setSelectedFeedback(feedback);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.modalHeader}>
          <button className={styles.closeButton} onClick={onClose}>
            <X size={20} />
          </button>
          <div className={styles.modalTitle}>
            <h2>Was this result helpful?</h2>
            <p>Your feedback helps us improve our AI</p>
          </div>
        </div>

        {/* Result Summary */}
        <div className={styles.resultSummary}>
          <div className={`${styles.resultBadge} ${result.isReal ? styles.realBadge : styles.fakeBadge}`}>
            {result.prediction}
          </div>
          <div className={styles.resultInfo}>
            <span className={styles.confidence}>{result.confidence}% confidence</span>
          </div>
        </div>

        {/* Feedback Options */}
        <div className={styles.feedbackSection}>
          <h3 className={styles.sectionTitle}>How accurate was this result?</h3>
          <div className={styles.feedbackOptions}>
            <button
              className={`${styles.feedbackButton} ${selectedFeedback === 'yes' ? styles.selected : ''}`}
              onClick={() => handleFeedbackSelect('yes')}
              disabled={isSubmitting}
            >
              <ThumbsUp size={20} />
              <span>Yes, it was accurate</span>
            </button>
            <button
              className={`${styles.feedbackButton} ${selectedFeedback === 'no' ? styles.selected : ''}`}
              onClick={() => handleFeedbackSelect('no')}
              disabled={isSubmitting}
            >
              <ThumbsDown size={20} />
              <span>No, it was not accurate</span>
            </button>
          </div>
        </div>

        {/* Comment Section */}
        {selectedFeedback && (
          <div className={styles.commentSection}>
            <h3 className={styles.sectionTitle}>
              <MessageSquare size={16} />
              Additional comments (optional)
            </h3>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us more about your experience..."
              className={styles.commentInput}
              rows={3}
              disabled={isSubmitting}
            />
          </div>
        )}

        {/* Actions */}
        <div className={styles.modalFooter}>
          <button 
            className="minimal-button"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Skip
          </button>
          <button 
            className="minimal-button primary"
            onClick={handleSubmit}
            disabled={!selectedFeedback || isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;
