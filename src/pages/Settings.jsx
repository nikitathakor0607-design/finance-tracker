import React, { useContext } from 'react';
import { Globe, Shield, ChevronRight, Moon, Sun, Database, Trash2, CreditCard } from 'lucide-react';
import { ThemeContext } from '../context/ThemeContext';
import { Link } from 'react-router-dom';
import '../styles/settings.css';

/**
 * Settings Component: Handles App Customization, Security, and Data logic.
 * Features: Dark/Light Theme Toggle, Currency Switch, and LocalStorage Management.
 */
const Settings = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  // Function to clear local storage data (Emergency Reset)
  const handleClearData = () => {
    if (window.confirm("Are you sure? This will delete all your transaction history permanently.")) {
      localStorage.removeItem('finance_data');
      window.location.reload();
    }
  };

  return (
    <div className="settings-wrapper fade-in">
      <header className="settings-header">
        <h1 className="font-display text-gold">App Settings</h1>
        <p className="text-muted">Personalize your luxury wealth tracking experience.</p>
      </header>

      <div className="settings-grid">
        
        {/* SECTION 1: APPEARANCE & THEME */}
        <section className="settings-section glass-morphism">
          <h3 className="section-title"><Globe size={18} /> Appearance</h3>
          
          <div className="setting-item">
            <div className="item-info">
              <p>{isDarkMode ? 'Luxury Dark Mode' : 'Executive Light Mode'}</p>
              <span>Switch between gold-dark and bright-clean aesthetics.</span>
            </div>
            
            <label className="switch">
              <input 
                type="checkbox" 
                checked={isDarkMode} 
                onChange={toggleTheme} 
              />
              <span className="slider">
                <span className="toggle-icon">
                   {isDarkMode ? <Moon size={14} /> : <Sun size={14} />}
                </span>
              </span>
            </label>
          </div>

          <div className="setting-item">
            <div className="item-info">
              <p>Primary Currency</p>
              <span>Set your preferred currency symbol for the dashboard.</span>
            </div>
            <select className="gold-select">
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </div>
        </section>

        {/* SECTION 2: PRIVACY & SECURITY */}
        <section className="settings-section glass-morphism">
          <h3 className="section-title"><Shield size={18} /> Security & Legal</h3>
          
          <Link to="/privacy" className="setting-link">
            <div className="item-info">
              <p>Privacy Policy</p>
              <span>How your local data is protected.</span>
            </div>
            <ChevronRight size={18} />
          </Link>

          <Link to="/terms" className="setting-link">
            <div className="item-info">
              <p>Terms of Service</p>
              <span>Rules and usage guidelines for this tool.</span>
            </div>
            <ChevronRight size={18} />
          </Link>
        </section>

        {/* SECTION 3: DATA MANAGEMENT */}
        <section className="settings-section glass-morphism">
          <h3 className="section-title"><Database size={18} /> Data Management</h3>
          
          <div className="setting-item">
            <div className="item-info">
              <p>Clear All Records</p>
              <span>Permanently delete all financial transaction history.</span>
            </div>
            <button className="btn-danger" onClick={handleClearData}>
              <Trash2 size={16} /> Reset Vault
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Settings;