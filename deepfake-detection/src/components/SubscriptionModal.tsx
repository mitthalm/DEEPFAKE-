import React from 'react';
import { X, Crown, Zap, Shield, Users } from 'lucide-react';
import styles from './SubscriptionModal.module.css';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlanSelect: (plan: string) => void;
}

interface Plan {
  id: string;
  name: string;
  price: string;
  priceInINR: string;
  features: string[];
  recommended?: boolean;
  icon: React.ReactNode;
}

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ isOpen, onClose, onPlanSelect }) => {
  if (!isOpen) return null;

  const plans: Plan[] = [
    {
      id: 'basic',
      name: 'Basic Plan',
      price: '$2.99',
      priceInINR: '₹199',
      features: [
        '50 scans per month',
        'Standard processing speed',
        'Email support'
      ],
      icon: <Users size={24} />
    },
    {
      id: 'pro',
      name: 'Pro Plan',
      price: '$7.49',
      priceInINR: '₹499',
      features: [
        'Unlimited scans',
        'Priority processing',
        'Advanced analytics',
        'Priority support'
      ],
      recommended: true,
      icon: <Zap size={24} />
    },
    {
      id: 'enterprise',
      name: 'Enterprise Plan',
      price: '$14.99',
      priceInINR: '₹999',
      features: [
        'Unlimited scans',
        'Priority processing',
        'Advanced analytics',
        'API access',
        'Dedicated support',
        'Custom integrations'
      ],
      icon: <Shield size={24} />
    }
  ];

  const handlePlanSelect = (plan: Plan) => {
    onPlanSelect(plan.id);
    onClose();
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.modalHeader}>
          <button className={styles.closeButton} onClick={onClose}>
            <X size={24} />
          </button>
          <div className={styles.modalTitle}>
            <Crown className={styles.titleIcon} />
            <h2>Choose Your Plan</h2>
            <p>Unlock unlimited deepfake detection scans</p>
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
              
              <div className={styles.planIcon}>
                {plan.icon}
              </div>
              
              <div className={styles.planContent}>
                <h3 className={styles.planName}>{plan.name}</h3>
                <div className={styles.planPricing}>
                  <span className={styles.planPrice}>{plan.priceInINR}</span>
                  <span className={styles.planPeriod}>/month</span>
                </div>
                
                <ul className={styles.planFeatures}>
                  {plan.features.map((feature, index) => (
                    <li key={index} className={styles.feature}>
                      <span className={styles.featureCheck}>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <button
                className={`${styles.planButton} ${plan.recommended ? styles.recommendedButton : ''}`}
                onClick={() => handlePlanSelect(plan)}
              >
                {plan.recommended ? 'Get Pro' : 'Choose Basic'}
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className={styles.modalFooter}>
          <div className={styles.footerContent}>
            <div className={styles.securityInfo}>
              <Shield className={styles.securityIcon} />
              <div>
                <h4>Secure Payment</h4>
                <p>All transactions are encrypted and secure</p>
              </div>
            </div>
            <div className={styles.footerLinks}>
              <a href="#" className={styles.footerLink}>Terms of Service</a>
              <a href="#" className={styles.footerLink}>Privacy Policy</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;
