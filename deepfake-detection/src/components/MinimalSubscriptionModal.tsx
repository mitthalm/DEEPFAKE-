import React from 'react';
import { X, Zap, Shield, Users } from 'lucide-react';
import styles from './MinimalSubscriptionModal.module.css';

interface MinimalSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlanSelect: (plan: string) => void;
  onGoToDashboard: () => void;
}

interface Plan {
  id: string;
  name: string;
  priceInINR: string;
  features: string[];
  recommended?: boolean;
  icon: React.ReactNode;
}

const MinimalSubscriptionModal: React.FC<MinimalSubscriptionModalProps> = ({ 
  isOpen, 
  onClose, 
  onPlanSelect,
  onGoToDashboard
}) => {
  if (!isOpen) return null;

  const plans: Plan[] = [
    {
      id: 'basic',
      name: 'Basic',
      priceInINR: '₹199',
      features: [
        '50 scans per month',
        'Standard processing',
        'Email support'
      ],
      icon: <Users size={20} />
    },
    {
      id: 'pro',
      name: 'Pro',
      priceInINR: '₹499',
      features: [
        'Unlimited scans',
        'Priority processing',
        'Advanced analytics',
        'Priority support'
      ],
      recommended: true,
      icon: <Zap size={20} />
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      priceInINR: '₹999',
      features: [
        'Unlimited scans',
        'Priority processing',
        'Advanced analytics',
        'API access',
        'Dedicated support'
      ],
      icon: <Shield size={20} />
    }
  ];

  const handlePlanSelect = (plan: Plan) => {
    onPlanSelect(plan.id);
    onClose();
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
            <h2>Free limit reached</h2>
            <p>Upgrade to continue scanning</p>
          </div>
        </div>

        {/* Plans */}
        <div className={styles.plansContainer}>
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`${styles.planCard} ${plan.recommended ? styles.recommended : ''}`}
            >
              {plan.recommended && (
                <div className={styles.recommendedBadge}>
                  Most Popular
                </div>
              )}
              
              <div className={styles.planHeader}>
                <div className={styles.planIcon}>
                  {plan.icon}
                </div>
                <div className={styles.planInfo}>
                  <h3 className={styles.planName}>{plan.name}</h3>
                  <div className={styles.planPricing}>
                    <span className={styles.planPrice}>{plan.priceInINR}</span>
                    <span className={styles.planPeriod}>/month</span>
                  </div>
                </div>
              </div>
              
              <ul className={styles.planFeatures}>
                {plan.features.map((feature, index) => (
                  <li key={index} className={styles.feature}>
                    <span className={styles.featureCheck}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button
                className={`minimal-button ${styles.planButton} ${plan.recommended ? styles.recommendedButton : ''}`}
                onClick={() => handlePlanSelect(plan)}
              >
                {plan.recommended ? 'Subscribe Now' : 'Choose Basic'}
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className={styles.modalFooter}>
          <button 
            className="minimal-button"
            onClick={onGoToDashboard}
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default MinimalSubscriptionModal;
