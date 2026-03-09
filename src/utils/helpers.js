/**
 * Global Helper Utilities for Royal Finance Tracker.
 * These functions handle formatting, calculations, and UI enhancements.
 */

/**
 * Formats a number into a luxury currency string.
 * @param {number} amount - The numeric value to format.
 * @param {string} currencyCode - The ISO currency code (e.g., 'INR', 'USD').
 * @param {string} locale - The region format (e.g., 'en-IN' for ₹, 'en-US' for $).
 * @returns {string} - A formatted string like "₹ 1,25,000" or "$ 12,500".
 */
export const formatCurrency = (amount, currencyCode = 'INR', locale = 'en-IN') => {
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currencyCode,
        // We set fraction digits to 0 to maintain a clean, high-end aesthetic.
        maximumFractionDigits: 0, 
    }).format(amount);
};

/**
 * Standardizes date strings into a professional, readable format.
 * @param {string|Date} date - The date value to be formatted.
 * @returns {string} - A string like "08 Mar 2026".
 */
export const formatDate = (date) => {
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Date(date).toLocaleDateString('en-GB', options);
};

/**
 * Calculates the spending percentage against a budget limit.
 * @param {number} spent - Total amount spent.
 * @param {number} limit - The defined budget cap.
 * @returns {string} - A percentage string capped at 100% (e.g., "75.5").
 */
export const calculatePercentage = (spent, limit) => {
    if (!limit || limit === 0) return "0";
    const percentage = (spent / limit) * 100;
    // Returns a maximum of 100 to prevent progress bars from overflowing.
    return Math.min(percentage, 100).toFixed(1);
};

/**
 * Compacts large numbers for clean UI displays (e.g., 1.5M instead of 1,500,000).
 * @param {number} num - The number to compress.
 * @returns {string} - Compact string format.
 */
export const formatShortNumber = (num) => {
    return new Intl.NumberFormat('en-US', {
        notation: "compact",
        compactDisplay: "short"
    }).format(num);
};

/**
 * Generates a time-based greeting for the user dashboard.
 * @returns {string} - "Good Morning", "Good Afternoon", or "Good Evening".
 */
export const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
};