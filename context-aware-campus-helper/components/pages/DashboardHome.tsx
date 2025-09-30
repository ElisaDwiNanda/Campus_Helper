import React from 'react';
import RecommendationCarousel from '../dashboard/RecommendationCarousel';
import Schedule from '../dashboard/Schedule';
import WeatherCard from '../dashboard/WeatherCard';
import ClockCard from '../dashboard/ClockCard';
import BatteryCard from '../dashboard/BatteryCard';
import NextClassCard from '../dashboard/NextClassCard';

const DashboardHome: React.FC = () => {
    return (
        <div>
            <header className="mb-8">
                <h1 className="text-3xl font-bold">Good morning, Alex!</h1>
                <p className="text-slate-500">Here's your personalized dashboard for today.</p>
            </header>
            <RecommendationCarousel />
            
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <WeatherCard />
                <ClockCard />
                <BatteryCard />
                <NextClassCard />
            </section>

            <Schedule />
        </div>
    );
};

export default DashboardHome;