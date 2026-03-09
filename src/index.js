import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

/** Application Entry Point */
import App from './App';

/** * Global Context Providers 
 * Order is important: Auth provides identity, Theme provides UI state, 
 * and Finance manages the core application data.
 */
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { FinanceProvider } from './context/FinanceContext';

/** * Global Styles
 * index.css contains Tailwind directives and luxury root variables.
 */
import './index.css';

// Initialize the Concurrent Mode Root
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      {/* 1. AuthProvider: Checks if the user is logged in first */}
      <AuthProvider>
        
        {/* 2. ThemeProvider: Sets the Gold-Dark or Light theme across the app */}
        <ThemeProvider>
          
          {/* 3. FinanceProvider: Loads transactions and balances from LocalStorage */}
          <FinanceProvider>
            
            {/* The Main Application Component */}
            <App />
            
          </FinanceProvider>
        </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);