import React, { createContext, useState, useEffect } from 'react';

/**
 * FinanceContext: The core engine for income and expense management.
 * Handles CRUD operations for transactions and calculates global balances.
 */
export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
    const [transactions, setTransactions] = useState([]);

    // Hydrate state from LocalStorage on app startup
    useEffect(() => {
        const savedData = localStorage.getItem('finance_data');
        if (savedData) {
            setTransactions(JSON.parse(savedData));
        }
    }, []);

    /**
     * Adds a new financial entry and updates the local database.
     * @param {Object} item - The transaction object (title, amount, type).
     */
    const addTransaction = (item) => {
        const updatedData = [item, ...transactions];
        setTransactions(updatedData);
        localStorage.setItem('finance_data', JSON.stringify(updatedData));
    };

    /**
     * Removes a specific transaction based on its unique ID.
     */
    const deleteTransaction = (id) => {
        const filteredData = transactions.filter(t => t.id !== id);
        setTransactions(filteredData);
        localStorage.setItem('finance_data', JSON.stringify(filteredData));
    };

    /**
     * Computes the total income and expenses using the reduce accumulator.
     */
    const totals = transactions.reduce((acc, curr) => {
        if (curr.type === 'income') acc.income += curr.amount;
        else acc.expense += curr.amount;
        return acc;
    }, { income: 0, expense: 0 });

    const balance = totals.income - totals.expense;

    return (
        <FinanceContext.Provider value={{ 
            transactions, 
            addTransaction, 
            deleteTransaction, 
            balance, 
            totals 
        }}>
            {children}
        </FinanceContext.Provider>
    );
};