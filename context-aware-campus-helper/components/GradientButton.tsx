import React from 'react';

interface GradientButtonProps {
    children: React.ReactNode;
    type: 'button' | 'submit' | 'reset';
    onClick?: () => void;
}

const GradientButton: React.FC<GradientButtonProps> = ({ children, type, onClick }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-3 px-4 rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-lg"
        >
            {children}
        </button>
    );
};

export default GradientButton;
