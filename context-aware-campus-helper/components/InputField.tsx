import React from 'react';

interface InputFieldProps {
    id: string;
    type: string;
    placeholder: string;
    icon: React.ReactNode;
}

const InputField: React.FC<InputFieldProps> = ({ id, type, placeholder, icon }) => {
    return (
        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                {icon}
            </div>
            <input
                id={id}
                type={type}
                placeholder={placeholder}
                className="w-full pl-10 pr-4 py-3 bg-slate-100 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
        </div>
    );
};

export default InputField;
