import React from 'react';
import Schedule from '../dashboard/Schedule';

const SchedulePage: React.FC = () => {
    return (
        <div>
            <header className="mb-8">
                <h1 className="text-3xl font-bold">My Schedule</h1>
                <p className="text-slate-500">Manage your classes, appointments, and deadlines.</p>
            </header>
            <Schedule />
        </div>
    );
};

export default SchedulePage;
