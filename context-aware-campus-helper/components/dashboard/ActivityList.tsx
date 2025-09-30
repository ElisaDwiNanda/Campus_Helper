import React from 'react';

const activities = [
    {
        id: 1,
        text: 'Weather is rainy. Don\'t forget your umbrella!',
        time: 'Just now',
        avatar: '🌦️'
    },
    {
        id: 2,
        text: 'Deadline for Programming task is tomorrow.',
        time: '1h ago',
        avatar: '💻'
    },
    {
        id: 3,
        text: 'Lunch recommendation: Canteen B has a discount.',
        time: '4h ago',
        avatar: '🍔'
    },
];

const ActivityList: React.FC = () => {
    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold">Recent Notifications</h3>
                <a href="#" className="text-sm text-indigo-600 hover:underline">View All</a>
            </div>
            <div className="space-y-4">
                {activities.map(activity => (
                    <div key={activity.id} className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-xl">
                            {activity.avatar}
                        </div>
                        <div>
                            <p className="text-sm font-medium">{activity.text}</p>
                            <p className="text-xs text-slate-400">{activity.time}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ActivityList;
