import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    const { user, login, logout, loading } = context;

  
    const userName = user ? user.name.charAt(0).toUpperCase() + user.name.slice(1) : 'Guest';

    return {
        user,
        userName,
        login,
        logout,
        isAuthenticated: !!user, 
        loading
    };
};

export default useAuth;