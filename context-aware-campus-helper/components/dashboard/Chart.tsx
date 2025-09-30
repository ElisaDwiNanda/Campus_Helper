import React from 'react';

const Chart: React.FC = () => {
    return (
        <div className="bg-indigo-600 text-white p-4 rounded-xl">
            <h3 className="font-semibold mb-2">Productivity This Week</h3>
            <div className="w-full h-32">
                <svg width="100%" height="100%" viewBox="0 0 100 50" preserveAspectRatio="none">
                    <path d="M 0 40 C 10 10, 30 50, 50 20 S 70 0, 90 30, 100 25" stroke="#a5b4fc" fill="none" strokeWidth="2" />
                    <circle cx="50" cy="20" r="2" fill="white" />
                     <text x="46" y="15" fill="white" fontSize="5">25 Tasks</text>
                </svg>
            </div>
             <div className="flex justify-between text-xs text-indigo-200 mt-2">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
            </div>
        </div>
    );
}

export default Chart;
