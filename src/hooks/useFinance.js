import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { formatCurrency } from '../utils/helpers';

/**
 * useFinance: Custom hook providing a clean interface for financial logic.
 * Abstracts context complexities for components like Dashboard and Charts.
 */
const useFinance = () => {
    const context = useContext(FinanceContext);

    if (!context) {
        throw new Error('useFinance must be used within a FinanceProvider');
    }

    const { transactions, addTransaction, deleteTransaction, balance, totals } = context;

    /**
     * Formats the current balance with luxury currency settings (e.g., ₹ 10,00,000).
     */
    const formattedBalance = formatCurrency(balance);

    /**
     * Returns the 3 most recent entries for the 'Recent Transactions' UI list.
     */
    const recentTransactions = transactions.slice(0, 3);

    return {
        transactions,
        recentTransactions,
        addTransaction,
        deleteTransaction,
        balance,
        totals,
        formattedBalance,
    };
};

export default useFinance;