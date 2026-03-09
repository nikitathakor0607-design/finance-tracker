import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ArrowRight, Wallet } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import '../styles/auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const userData = { name: 'User', email: email };
    login(userData);
    navigate('/');
  };

  return (
    <div className="auth-wrapper">
      <div className="login-card glass-morphism">
        <div className="auth-header">
          <Wallet className="text-gold" size={40} />
          <h1 className="font-display">Welcome Back</h1>
        </div>

        <form onSubmit={handleLogin} className="auth-form">
          <div className="input-field">
            <label>Email Address</label>
            <div className="input-wrapper">
              <Mail size={18} className="input-icon" />
              <input type="email" placeholder="name@luxury.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
          </div>

          <div className="input-field">
            <label>Password</label>
            <div className="input-wrapper">
              <Lock size={18} className="input-icon" />
              <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
          </div>

          <button type="submit" className="login-btn gold-gradient">
            <span>Sign In to Vault</span>
            <ArrowRight size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;