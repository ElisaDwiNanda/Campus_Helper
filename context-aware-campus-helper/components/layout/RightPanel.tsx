import React from 'react';
import ActivityList from '../dashboard/ActivityList';
import Chart from '../dashboard/Chart';

const RightPanel: React.FC = () => {
  return (
    <aside className="flex-[1] bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-8">
      <ActivityList />
      <Chart />
    </aside>
  );
};

export default RightPanel;