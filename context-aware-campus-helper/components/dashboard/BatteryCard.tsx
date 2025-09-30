import React from 'react';
import useBatteryStatus from '../../hooks/useBatteryStatus';
import { BatteryIcon } from '../icons/InfoIcons';

const BatteryCard: React.FC = () => {
    const { level, charging } = useBatteryStatus();

    const batteryLevel = level !== null ? Math.round(level * 100) : '...';
    const status = charging ? 'Charging' : 'On Battery';

    return (
        <div className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-4">
            <div className="text-indigo-500">
                <BatteryIcon charging={charging} />
            </div>
            <div className="flex-1 min-w-0">
                <p className="font-bold text-lg truncate">{batteryLevel}%</p>
                <p className="text-sm text-slate-500 truncate">{level !== null ? status : 'N/A'}</p>
            </div>
        </div>
    );
};

export default BatteryCard;