import React from 'react';
import { FileText, CheckCircle, AlertTriangle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../styles/legal.css';

/**
 * TermsOfService Component: Outlines the usage rules for the Royal Finance Tracker.
 */
const TermsOfService = () => {
  const navigate = useNavigate();

  return (
    <div className="legal-wrapper fade-in">
      <div className="legal-card glass-morphism">
        <header className="legal-header">
          <button className="back-circle-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-gold font-display">Terms of Service</h1>
          <p className="last-updated">Last Updated: March 08, 2026</p>
        </header>

        <div className="legal-content">
          <section>
            <h3><CheckCircle size={18} /> 1. Acceptance of Agreement</h3>
            <p>By accessing Royal Finance Tracker, you agree to be bound by these terms. This application is a personal wealth management tool designed for individual tracking and educational purposes.</p>
          </section>

          <section>
            <h3><FileText size={18} /> 2. Local Data Governance</h3>
            <p>All financial records are stored locally within your browser's <strong>LocalStorage</strong>. We do not maintain backups on external servers. You are solely responsible for exporting your data if you intend to clear your browser cache.</p>
          </section>

          <section>
            <h3><AlertTriangle size={18} /> 3. No Financial Advice</h3>
            <p>The insights and efficiency scores provided are based on raw data inputs. This tool does not provide professional financial, investment, or legal advice. Use the information at your own discretion.</p>
          </section>

          <section>
            <h3><CheckCircle size={18} /> 4. Modifications to Service</h3>
            <p>We reserve the right to modify or discontinue features of the tracker at any time without prior notice to enhance the "Luxury Pro" experience for all users.</p>
          </section>
        </div>

        <div className="legal-footer">
          <p>© 2026 Royal Finance Tracker | Crafted for Excellence</p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;