import React from 'react';
import PlusIcon from '../icons/PlusIcon';

const tasks = [
    { id: 1, text: 'Complete Physics Homework 5', category: 'Physics', due: 'Jan 16', completed: false },
    { id: 2, text: 'Read Chapter 3 of "Intro to Algorithms"', category: 'Programming', due: 'Jan 18', completed: false },
    { id: 3, text: 'Prepare presentation for Group Project', category: 'Project', due: 'Jan 20', completed: false },
    { id: 4, text: 'Submit Calculus II assignment', category: 'Calculus', due: 'Jan 15', completed: true },
];

const TaskItem: React.FC<{ task: typeof tasks[0] }> = ({ task }) => (
    <div className={`p-4 rounded-lg flex items-center justify-between ${task.completed ? 'bg-slate-100 text-slate-500' : 'bg-white'}`}>
        <div className="flex items-center gap-4">
            <input type="checkbox" defaultChecked={task.completed} className="h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
            <div>
                <p className={`font-semibold ${task.completed ? 'line-through' : 'text-slate-800'}`}>{task.text}</p>
                <p className="text-sm text-slate-500">{task.category}</p>
            </div>
        </div>
        <div className="text-sm text-slate-500">{task.due}</div>
    </div>
);

const TasksPage: React.FC = () => {
    const upcomingTasks = tasks.filter(t => !t.completed);
    const completedTasks = tasks.filter(t => t.completed);

    return (
        <div>
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">My Tasks</h1>
                    <p className="text-slate-500">You have {upcomingTasks.length} upcoming tasks.</p>
                </div>
                <button className="flex items-center gap-2 bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                    <PlusIcon />
                    <span>Add Task</span>
                </button>
            </header>

            <div className="space-y-6">
                <div>
                    <h2 className="text-lg font-semibold mb-4">Upcoming</h2>
                    <div className="space-y-3">
                        {upcomingTasks.map(task => <TaskItem key={task.id} task={task} />)}
                    </div>
                </div>

                <div>
                    <h2 className="text-lg font-semibold mb-4">Completed</h2>
                     <div className="space-y-3">
                        {completedTasks.map(task => <TaskItem key={task.id} task={task} />)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TasksPage;
