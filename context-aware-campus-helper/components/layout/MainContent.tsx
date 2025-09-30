import React from 'react';
import DashboardHome from '../pages/DashboardHome';
import SchedulePage from '../pages/SchedulePage';
import TasksPage from '../pages/TasksPage';
import MessagesPage from '../pages/MessagesPage';

interface MainContentProps {
    activePage: string;
}

const MainContent: React.FC<MainContentProps> = ({ activePage }) => {
    const renderPage = () => {
        switch (activePage) {
            case 'Home':
                return <DashboardHome />;
            case 'Schedule':
                return <SchedulePage />;
            case 'Tasks':
                return <TasksPage />;
            case 'Messages':
                return <MessagesPage />;
            default:
                return <DashboardHome />;
        }
    };

    return (
        <>
            {renderPage()}
        </>
    );
};

export default MainContent;