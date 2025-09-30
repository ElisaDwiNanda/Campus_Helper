import React, { useState, useEffect } from 'react';
import { ClockIcon } from '../icons/InfoIcons';

const ClockCard: React.FC = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timerId = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return () => clearInterval(timerId);
    }, []);

    return (
        <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-4">
            <div className="text-indigo-500">
                <ClockIcon />
            </div>
            <div className="flex-1 min-w-0">
                <p className="font-bold text-lg truncate">{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                <p className="text-sm text-slate-500 truncate">{time.toLocaleDateString([], { weekday: 'long' })}</p>
            </div>
        </div>
    );
};

export default ClockCard;