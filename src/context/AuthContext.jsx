import React, { createContext, useState, useEffect } from 'react';

/**
 * AuthContext: Manages user session and authentication state across the app.
 * Utilizes LocalStorage for persistent login sessions.
 */
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Effect to check for an existing session in LocalStorage on initial mount
    useEffect(() => {
        const savedUser = localStorage.getItem('finance_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false); // Stop loading once the check is complete
    }, []);

    /**
     * @param {Object} userData - Contains user details (name, email, etc.)
     * Sets user state and persists it to browser storage.
     */
    const login = (userData) => {
        setUser(userData);
        localStorage.setItem('finance_user', JSON.stringify(userData));
    };

    /**
     * Clears user state and removes authentication data from storage.
     */
    const logout = () => {
        setUser(null);
        localStorage.removeItem('finance_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {/* Render children only after checking the initial auth state */}
            {!loading && children}
        </AuthContext.Provider>
    );
};