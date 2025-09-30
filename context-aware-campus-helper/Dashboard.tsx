import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import MainContent from './components/layout/MainContent';
import RightPanel from './components/layout/RightPanel';

interface DashboardProps {
    onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
    const [activePage, setActivePage] = useState('Home');

    return (
        <div className="bg-slate-100 min-h-screen flex text-slate-800">
            <Sidebar activePage={activePage} setActivePage={setActivePage} onLogout={onLogout} />
            <div className="flex-1 flex p-6 gap-6">
                <div className="flex-[3] space-y-6 overflow-y-auto">
                    <MainContent activePage={activePage} />
                </div>
                <div className="flex-[1]">
                    <RightPanel />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;