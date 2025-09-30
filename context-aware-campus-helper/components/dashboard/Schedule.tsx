import React, { useState } from 'react';

type View = 'month' | 'week' | 'day';

const events = [
    { date: 15, title: 'Programming Class', time: '10:00 AM - 12:00 PM', location: 'Building C', color: 'indigo' },
    { date: 16, title: 'Submit Physics Homework', time: 'Deadline at 11:59 PM', location: '', color: 'red' },
    { date: 17, title: 'Group Project Meeting', time: '01:00 PM', location: 'Library', color: 'teal' },
    { date: 17, title: 'Calculus II Class', time: '03:00 PM - 04:30 PM', location: 'Building A', color: 'indigo' },
];

const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

const Schedule: React.FC = () => {
    const [view, setView] = useState<View>('week');

    const renderMonthView = () => (
        <div className="grid grid-cols-7 gap-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <div key={day} className="text-center font-bold text-slate-500 text-sm">{day}</div>)}
            {daysInMonth.map(day => {
                const event = events.find(e => e.date === day);
                return (
                    <div key={day} className={`p-2 h-20 border rounded-lg flex flex-col ${event ? 'bg-indigo-50 border-indigo-200' : 'bg-slate-50'}`}>
                        <span className="font-semibold">{day}</span>
                        {event && <span className={`mt-auto text-xs font-semibold text-${event.color}-600 truncate`}>{event.title}</span>}
                    </div>
                );
            })}
        </div>
    );

    const renderWeekView = () => (
         <div className="space-y-4">
            {[15, 16, 17, 18, 19].map(day => {
                 const dayEvents = events.filter(e => e.date === day);
                 const dayName = new Date(2024, 0, day).toLocaleDateString('en-US', { weekday: 'short' });
                 return (
                    <div key={day} className="flex items-start gap-4">
                        <div className="text-center w-12 flex-shrink-0">
                            <p className="font-bold text-slate-800">{dayName}</p>
                            <p className="text-sm text-slate-500">{day}</p>
                        </div>
                        <div className="flex-1 space-y-2">
                            {dayEvents.length > 0 ? dayEvents.map(event => (
                                <div key={event.title} className={`bg-${event.color}-100 border-l-4 border-${event.color}-500 rounded p-3`}>
                                    <p className={`font-semibold text-${event.color}-800`}>{event.title}</p>
                                    <p className={`text-sm text-${event.color}-600`}>{event.time}{event.location && ` at ${event.location}`}</p>
                                </div>
                            )) : <div className="h-10"></div>}
                        </div>
                    </div>
                 )
            })}
        </div>
    );

    const renderDayView = () => {
         const dayEvents = events.filter(e => e.date === 17); // Example day
         return (
            <div className="space-y-4">
                 <h4 className="font-bold text-xl">Wednesday, Jan 17</h4>
                 {dayEvents.map(event => (
                     <div key={event.title} className={`bg-${event.color}-100 border-l-4 border-${event.color}-500 rounded p-3`}>
                         <p className={`font-semibold text-${event.color}-800`}>{event.title}</p>
                         <p className={`text-sm text-${event.color}-600`}>{event.time}{event.location && ` at ${event.location}`}</p>
                     </div>
                 ))}
             </div>
         );
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">January 2024</h3>
                <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
                    {(['month', 'week', 'day'] as View[]).map(v => (
                        <button key={v} onClick={() => setView(v)} className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors ${view === v ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:bg-slate-200'}`}>
                            {v.charAt(0).toUpperCase() + v.slice(1)}
                        </button>
                    ))}
                </div>
            </div>
            {view === 'month' && renderMonthView()}
            {view === 'week' && renderWeekView()}
            {view === 'day' && renderDayView()}
        </div>
    );
}

export default Schedule;