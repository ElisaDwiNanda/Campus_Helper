import React from 'react';
import { CalendarDaysIcon } from '../icons/InfoIcons';

const NextClassCard: React.FC = () => {
    return (
        <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-4">
            <div className="text-indigo-500">
                <CalendarDaysIcon />
            </div>
            <div className="flex-1 min-w-0">
                <p className="font-bold text-lg truncate">Calculus II</p>
                <p className="text-sm text-slate-500 truncate">10:00 AM - Building C</p>
            </div>
        </div>
    );
};

export default NextClassCard;