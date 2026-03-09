import React from 'react';
import { User, Mail, ShieldCheck, Calendar, Camera, Edit3, Award, Star } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import '../styles/profile.css';

const Profile = () => {
  const { user, userName } = useAuth();

  return (
    <div className="profile-wrapper fade-in">
      {/* Header Section */}
      <header className="profile-header">
        <h1 className="font-display text-gold">My Royal Profile</h1>
        <p className="text-muted">Manage your premium account and financial identity.</p>
      </header>

      <div className="profile-grid">
        {/* Left Side: Identity Card */}
        <aside className="profile-card glass-morphism">
          <div className="avatar-section">
            <div className="avatar-big">
              <img 
                src={`https://ui-avatars.com/api/?name=${userName}&background=D4AF37&color=000&size=128&bold=true`} 
                alt="User Avatar" 
              />
              <button className="edit-avatar-btn gold-gradient">
                <Camera size={16} />
              </button>
            </div>
            <h2 className="user-name-title font-display">{userName}</h2>
            <div className="membership-container">
              <Star size={14} className="text-gold" />
              <span className="membership-badge">ELITE MEMBER</span>
            </div>
          </div>

          <div className="profile-stats-divider"></div>

          <div className="profile-stats">
            <div className="p-stat">
              <span>Member Since</span>
              <p>March 2026</p>
            </div>
            <div className="p-stat">
              <span>Account Type</span>
              <p className="text-gold">Pro Vault</p>
            </div>
          </div>
        </aside>

        {/* Right Side: Detailed Info */}
        <main className="details-container">
          <div className="info-box glass-morphism">
            <div className="info-header">
              <h3><Award size={20} className="text-gold" /> Personal Identity</h3>
              <button className="edit-inline-btn">
                <Edit3 size={16} /> <span>Edit Profile</span>
              </button>
            </div>
            
            <div className="info-list">
              <div className="info-item pro-hover">
                <div className="info-icon-bg">
                  <User className="text-gold" size={20} />
                </div>
                <div className="info-text">
                  <label>Full Name</label>
                  <p>{userName}</p>
                </div>
              </div>
              
              <div className="info-item pro-hover">
                <div className="info-icon-bg">
                  <Mail className="text-gold" size={20} />
                </div>
                <div className="info-text">
                  <label>Email Address</label>
                  <p>{user?.email || 'user@royalfinance.com'}</p>
                </div>
              </div>

              <div className="info-item pro-hover">
                <div className="info-icon-bg">
                  <ShieldCheck className="text-gold" size={20} />
                </div>
                <div className="info-text">
                  <label>Account Security</label>
                  <p>Two-Factor Authentication Enabled</p>
                </div>
              </div>

              <div className="info-item pro-hover">
                <div className="info-icon-bg">
                  <Calendar className="text-gold" size={20} />
                </div>
                <div className="info-text">
                  <label>Last Access</label>
                  <p>Today, 4:35 PM (IST)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Settings Quick Access */}
          <div className="info-box glass-morphism secondary-box">
             <p className="text-muted">Your data is encrypted with 256-bit security protocol.</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Profile;