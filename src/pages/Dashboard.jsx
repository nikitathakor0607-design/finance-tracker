import React, { useState, useMemo } from 'react';
import { Plus, TrendingUp, TrendingDown, ArrowRight, Activity, Clock } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import useFinance from '../hooks/useFinance';
import useAuth from '../hooks/useAuth';
import StatCard from '../components/StatCard';
import TransactionModal from '../components/TransactionModal';
import { getGreeting, formatCurrency, formatDate } from '../utils/helpers';
import '../styles/dashboard.css';

const Dashboard = () => {
  const { userName } = useAuth();
  const { transactions, totals, formattedBalance } = useFinance();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Chart Data: Showing the last 7 transactions
  const chartData = useMemo(() => {
    return [...transactions].reverse().slice(-7).map(t => ({
      name: formatDate(t.date),
      amount: Number(t.amount),
      type: t.type
    }));
  }, [transactions]);

  return (
    <div className="dashboard-wrapper fade-in">
      <header className="dashboard-header">
        <div className="welcome-text">
          <h1 className="font-display">{getGreeting()}, {userName}</h1>
          <p className="text-muted">Your financial intelligence report is ready.</p>
        </div>
        <button className="pro-btn gold-gradient" onClick={() => setIsModalOpen(true)}>
          <Plus size={20} />
          <span>New Entry</span>
        </button>
      </header>

      {/* Primary Stats Grid */}
      <div className="stats-grid">
        <StatCard title="Total Liquidity" amount={formattedBalance} type="balance" />
        <StatCard title="Monthly Inflow" amount={formatCurrency(totals.income)} type="income" />
        <StatCard title="Monthly Outflow" amount={formatCurrency(totals.expense)} type="expense" />
      </div>

      {/* Analytics Grid */}
      <div className="pro-analytics-grid">
        <div className="chart-container glass-morphism">
          <div className="box-header">
            <h3><Activity size={18} className="text-gold" /> Wealth Influx Trend</h3>
            <span className="badge-gold">Live Insights</span>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorGold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111', border: '1px solid #D4AF37', borderRadius: '12px' }}
                  itemStyle={{ color: '#D4AF37' }}
                />
                <Area type="monotone" dataKey="amount" stroke="#D4AF37" fill="url(#colorGold)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="summary-card glass-morphism">
           <h3>Efficiency Score</h3>
           <div className="score-circle">
              <span className="score-value">84%</span>
           </div>
           <p className="text-muted center-text">Excellent financial discipline this month.</p>
        </div>
      </div>

      {/* 🆕 RECENT TRANSACTIONS SECTION: Here you can see your added records */}
      <section className="transactions-section glass-morphism">
        <div className="box-header">
          <h3><Clock size={18} className="text-gold" /> Recent Transactions</h3>
          <button className="view-all">View All <ArrowRight size={14} /></button>
        </div>

        <div className="transaction-list">
          {transactions.length > 0 ? (
            transactions.slice(0, 5).map((t) => (
              <div key={t.id} className="transaction-item pro-hover">
                <div className="item-left">
                  <div className={`icon-circle ${t.type}`}>
                    {t.type === 'income' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                  </div>
                  <div className="item-info">
                    <p className="item-title">{t.category}</p>
                    <span className="item-date">{formatDate(t.date)}</span>
                  </div>
                </div>
                <div className={`item-amount ${t.type}`}>
                  {t.type === 'income' ? '+' : '-'} {formatCurrency(t.amount)}
                </div>
              </div>
            ))
          ) : (
            <p className="text-muted center-text">No records found. Add your first entry to start tracking.</p>
          )}
        </div>
      </section>

      <TransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Dashboard;