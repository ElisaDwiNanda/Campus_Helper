import React from 'react';

const messages = [
    { id: 1, sender: 'Prof. Evans', subject: 'Re: Question about Homework 3', time: '10:32 AM', unread: true },
    { id: 2, sender: 'Study Group', subject: 'Meeting time for this week', time: 'Yesterday', unread: false },
    { id: 3, sender: 'University Admin', subject: 'Campus-wide power outage notice', time: 'Jan 14', unread: false },
];

const MessagesPage: React.FC = () => {
    return (
        <div>
            <header className="mb-8">
                <h1 className="text-3xl font-bold">Messages</h1>
                <p className="text-slate-500">You have 1 unread message.</p>
            </header>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <ul>
                    {messages.map(message => (
                        <li key={message.id} className={`p-4 border-b border-slate-100 flex justify-between items-center hover:bg-slate-50 cursor-pointer ${message.unread ? 'font-bold' : ''}`}>
                            <div className="flex items-center gap-3">
                                {message.unread && <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>}
                                <div className={message.unread ? '' : 'pl-5'}>
                                    <p className="text-slate-800">{message.sender}</p>
                                    <p className={`text-sm ${message.unread ? 'text-slate-600' : 'text-slate-500'}`}>{message.subject}</p>
                                </div>
                            </div>
                            <p className="text-sm text-slate-400">{message.time}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default MessagesPage;
