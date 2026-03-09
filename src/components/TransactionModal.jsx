import React, { useState, useContext } from 'react';
import { X, PlusCircle, IndianRupee } from 'lucide-react';
import { FinanceContext } from '../context/FinanceContext';
import '../styles/modal.css';

const TransactionModal = ({ isOpen, onClose }) => {
  const { addTransaction } = useContext(FinanceContext);
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    type: 'expense',
    category: 'General'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.amount) return;

    const newEntry = {
      ...formData,
      id: Date.now(),
      amount: parseFloat(formData.amount),
      date: new Date().toLocaleDateString()
    };

    addTransaction(newEntry);
    setFormData({ title: '', amount: '', type: 'expense', category: 'General' });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-morphism">
        <div className="modal-header">
          <h2 className="font-display text-gold">New Transaction</h2>
          <button onClick={onClose} className="close-btn"><X size={24} /></button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="input-group">
            <label>Transaction Title</label>
            <input 
              type="text" 
              placeholder="e.g. Monthly Salary or Car Rent"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
            />
          </div>

          <div className="input-row">
            <div className="input-group">
              <label>Amount</label>
              <div className="amount-input-wrapper">
                <IndianRupee size={16} className="currency-icon" />
                <input 
                  type="number" 
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Type</label>
              <select 
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
          </div>

          <button type="submit" className="submit-btn gold-gradient-bg">
            <PlusCircle size={20} />
            <span>Add Transaction</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;