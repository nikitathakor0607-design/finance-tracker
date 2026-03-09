import React from 'react';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import '../styles/statcard.css';

const StatCard = ({ title, amount, type, icon }) => {
  const getIcon = () => {
    if (type === 'income') return <TrendingUp size={24} className="text-emerald" />;
    if (type === 'expense') return <TrendingDown size={24} className="text-rose" />;
    return <Wallet size={24} className="text-gold" />;
  };

  return (
    <div className={`stat-card ${type} glass-morphism`}>
      <div className="stat-card-inner">
        <div className="stat-info">
          <p className="stat-label">{title}</p>
          <h2 className="stat-amount">{amount}</h2>
          <div className="stat-badge">
            <span className="badge-text">+2.5% this month</span>
          </div>
        </div>
        <div className="stat-icon-wrapper">
          {icon || getIcon()}
        </div>
      </div>
      <div className="stat-border-bottom"></div>
    </div>
  );
};

export default StatCard;