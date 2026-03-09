import React from 'react';
import { Shield, Lock, EyeOff, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../styles/legal.css';

/**
 * PrivacyPolicy: Explains data handling and LocalStorage security.
 */
const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="legal-wrapper fade-in">
      <div className="legal-card glass-morphism">
        <header className="legal-header">
          <button className="back-circle-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-gold font-display">Privacy Policy</h1>
          <p className="last-updated">Effective Date: March 08, 2026</p>
        </header>

        <div className="legal-content">
          <section>
            <h3><Lock size={18} /> Local Data Encryption</h3>
            <p>Your financial data is stored exclusively in your browser's <strong>LocalStorage</strong>. We do not transmit your transactions to any external servers.</p>
          </section>

          <section>
            <h3><EyeOff size={18} /> Zero Tracking</h3>
            <p>Royal Finance Tracker does not use third-party cookies or analytics. Your wealth is your business alone.</p>
          </section>

          <section>
            <h3><Shield size={18} /> Data Control</h3>
            <p>You have full control. You can export your data or wipe it clean anytime through the <strong>Settings</strong> panel.</p>
          </section>
        </div>

        <div className="legal-footer">
          <p>Questions? Contact support@royalfinance.io</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;