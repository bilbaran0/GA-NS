import React from 'react';
import { Home, User, Bell } from 'lucide-react';
import { Tab } from './types';

interface NavBarProps {
  currentTab: Tab;
  setTab: (tab: Tab) => void;
}

const NavBar: React.FC<NavBarProps> = ({ currentTab, setTab }) => {
  return (
    <div className="fixed bottom-0 left-0 z-50 w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-t border-gray-100 dark:border-gray-800 pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-3 h-[70px] max-w-md mx-auto relative">
        <button 
          onClick={() => setTab(Tab.HOME)} 
          className="group relative flex flex-col items-center justify-center w-full h-full"
        >
          <div className={`transition-all duration-300 ${currentTab === Tab.HOME ? '-translate-y-1 text-brand-primary' : 'text-gray-400 dark:text-gray-500'}`}>
            <Home size={26} strokeWidth={currentTab === Tab.HOME ? 2.5 : 2} />
          </div>
          <span className={`absolute bottom-3 w-1.5 h-1.5 rounded-full bg-brand-primary transition-all duration-300 ${currentTab === Tab.HOME ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} />
        </button>

        <button 
          onClick={() => setTab(Tab.PROFILE)} 
          className="group relative flex flex-col items-center justify-center w-full h-full"
        >
          <div className={`transition-all duration-300 ${currentTab === Tab.PROFILE ? '-translate-y-1 text-brand-primary' : 'text-gray-400 dark:text-gray-500'}`}>
            <User size={26} strokeWidth={currentTab === Tab.PROFILE ? 2.5 : 2} />
          </div>
          <span className={`absolute bottom-3 w-1.5 h-1.5 rounded-full bg-brand-primary transition-all duration-300 ${currentTab === Tab.PROFILE ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} />
        </button>

        <button 
          onClick={() => setTab(Tab.NOTIFICATIONS)} 
          className="group relative flex flex-col items-center justify-center w-full h-full"
        >
          <div className={`transition-all duration-300 ${currentTab === Tab.NOTIFICATIONS ? '-translate-y-1 text-brand-primary' : 'text-gray-400 dark:text-gray-500'}`}>
            <Bell size={26} strokeWidth={currentTab === Tab.NOTIFICATIONS ? 2.5 : 2} />
          </div>
          <span className={`absolute bottom-3 w-1.5 h-1.5 rounded-full bg-brand-primary transition-all duration-300 ${currentTab === Tab.NOTIFICATIONS ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} />
        </button>
      </div>
    </div>
  );
};

export default NavBar;