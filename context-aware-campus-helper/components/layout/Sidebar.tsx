import React, { useState, useRef, useEffect } from 'react';
import { HomeIcon, CalendarIcon, DocumentTextIcon, ChatBubbleLeftRightIcon, LogoutIcon } from '../icons/NavIcons';

interface SidebarProps {
    activePage: string;
    setActivePage: (page: string) => void;
    onLogout: () => void;
}

const NavItem: React.FC<{
    icon: React.ReactNode;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`relative flex items-center justify-center w-full h-14 rounded-lg transition-colors group ${
            isActive
                ? 'bg-white text-indigo-700 shadow-lg'
                : 'text-indigo-200 hover:bg-indigo-600 hover:text-white'
        }`}
    >
        <span className={isActive ? 'text-indigo-700' : 'text-indigo-300 group-hover:text-white'}>{icon}</span>
        <span className="absolute left-full ml-4 px-3 py-1.5 bg-slate-800 text-white text-sm rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20 whitespace-nowrap">
            {label}
        </span>
    </button>
);

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, onLogout }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    
    const navItems = [
        { label: 'Home', icon: <HomeIcon />, page: 'Home' },
        { label: 'Schedule', icon: <CalendarIcon />, page: 'Schedule' },
        { label: 'Tasks', icon: <DocumentTextIcon />, page: 'Tasks' },
        { label: 'Messages', icon: <ChatBubbleLeftRightIcon />, page: 'Messages' },
    ];
    
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <aside className="w-20 bg-indigo-700 rounded-r-2xl p-4 shadow-2xl flex flex-col text-white">
            <div className="mb-10">
                 <div className="mx-auto bg-gradient-to-br from-pink-400 to-purple-500 w-12 h-12 rounded-lg flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">CH</span>
                </div>
            </div>

             <div className="relative mb-8 w-full" ref={menuRef}>
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="group relative w-full flex items-center justify-center p-2 rounded-lg hover:bg-indigo-600 transition-colors">
                    <img src="https://i.pravatar.cc/40?u=stella" alt="User Avatar" className="w-10 h-10 rounded-full border-2 border-indigo-400" />
                     <div className="absolute left-full ml-4 w-max bg-white rounded-lg shadow-md p-3 text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                        <p className="font-semibold">Stella Walton</p>
                        <p className="text-sm text-slate-500">Student</p>
                    </div>
                </button>
                {isMenuOpen && (
                     <div className="absolute left-full top-0 ml-2 w-48 bg-white rounded-lg shadow-xl py-2 z-10">
                        <a href="#" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">Atur Jadwal</a>
                        <a href="#" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">Biodata Diri</a>
                    </div>
                )}
            </div>

            <nav className="flex-1 space-y-4 w-full">
                {navItems.map(item => (
                    <NavItem
                        key={item.label}
                        icon={item.icon}
                        label={item.label}
                        isActive={activePage === item.page}
                        onClick={() => setActivePage(item.page)}
                    />
                ))}
            </nav>

            <div className="mt-auto w-full">
                 <button
                    onClick={onLogout}
                    className="relative flex items-center justify-center w-full h-14 rounded-lg transition-colors text-indigo-200 hover:bg-indigo-600 hover:text-white group"
                >
                    <span className="text-indigo-300 group-hover:text-white"><LogoutIcon /></span>
                    <span className="absolute left-full ml-4 px-3 py-1.5 bg-slate-800 text-white text-sm rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20 whitespace-nowrap">
                        Logout
                    </span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;