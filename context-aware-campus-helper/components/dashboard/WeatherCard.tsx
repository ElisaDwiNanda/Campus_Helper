import React from 'react';
import { SunIcon } from '../icons/InfoIcons';

const WeatherCard: React.FC = () => {
    return (
        <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-4">
            <div className="text-indigo-500">
                <SunIcon />
            </div>
            <div className="flex-1 min-w-0">
                <p className="font-bold text-lg truncate">25°C</p>
                <p className="text-sm text-slate-500 truncate">Sunny</p>
            </div>
        </div>
    );
};

export default WeatherCard;