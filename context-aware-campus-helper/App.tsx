import React, { useState } from 'react';
import AuthPage from './AuthPage';
import Dashboard from './Dashboard';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const handleLogin = () => setIsAuthenticated(true);
    const handleLogout = () => setIsAuthenticated(false);

    if (!isAuthenticated) {
        return <AuthPage onLogin={handleLogin} />;
    }

    return <Dashboard onLogout={handleLogout} />;
};

export default App;
