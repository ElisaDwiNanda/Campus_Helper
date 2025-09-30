import React from 'react';
import AuthCard from './components/AuthCard';

interface AuthPageProps {
    onLogin: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 p-4">
            <AuthCard onLogin={onLogin} />
        </div>
    );
};

export default AuthPage;