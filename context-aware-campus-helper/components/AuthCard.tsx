import React, { useState } from 'react';
import InputField from './InputField';
import GradientButton from './GradientButton';
import { AtIcon } from './icons/AtIcon';
import { LockIcon } from './icons/LockIcon';
import { UserIcon } from './icons/UserIcon';

interface AuthCardProps {
    onLogin: () => void;
}

type AuthView = 'login' | 'signup';

const AuthCard: React.FC<AuthCardProps> = ({ onLogin }) => {
    const [view, setView] = useState<AuthView>('login');

    const TabButton: React.FC<{
        label: string;
        currentView: AuthView;
        targetView: AuthView;
        setView: (view: AuthView) => void;
    }> = ({ label, currentView, targetView, setView }) => (
        <button
            onClick={() => setView(targetView)}
            className={`w-full py-2.5 text-sm font-semibold transition-colors duration-300 rounded-t-lg ${
                currentView === targetView
                    ? 'border-b-2 border-indigo-500 text-indigo-600'
                    : 'text-slate-500 hover:text-indigo-500'
            }`}
        >
            {label}
        </button>
    );

    return (
        <div className="bg-white rounded-2xl shadow-lg max-w-sm w-full">
            <div className="flex">
                <TabButton label="Sign In" currentView={view} targetView="login" setView={setView} />
                <TabButton label="Sign Up" currentView={view} targetView="signup" setView={setView} />
            </div>

            <div className="p-8">
                {view === 'login' ? (
                    <>
                        <div className="text-center mb-8">
                            <h1 className="text-2xl font-bold text-slate-800">Welcome Back!</h1>
                            <p className="text-slate-500">Sign in to continue</p>
                        </div>
                        <form onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
                            <div className="space-y-4">
                                <InputField id="email" type="email" placeholder="Email" icon={<AtIcon />} />
                                <InputField id="password" type="password" placeholder="Password" icon={<LockIcon />} />
                            </div>
                            <div className="mt-6">
                                <GradientButton type="submit">Login</GradientButton>
                            </div>
                            <div className="text-center mt-4 text-sm text-slate-500">
                                <a href="#" className="hover:underline">Forgot password?</a>
                            </div>
                        </form>
                    </>
                ) : (
                    <>
                        <div className="text-center mb-8">
                            <h1 className="text-2xl font-bold text-slate-800">Create Account</h1>
                            <p className="text-slate-500">Get started with a free account</p>
                        </div>
                        <form onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
                            <div className="space-y-4">
                                <InputField id="fullName" type="text" placeholder="Full Name" icon={<UserIcon />} />
                                <InputField id="signup-email" type="email" placeholder="Email" icon={<AtIcon />} />
                                <InputField id="signup-password" type="password" placeholder="Password" icon={<LockIcon />} />
                            </div>
                            <div className="mt-6">
                                <GradientButton type="submit">Create Account</GradientButton>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default AuthCard;
