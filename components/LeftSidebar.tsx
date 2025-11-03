
import React from 'react';
import { PlusIcon } from './icons';

const ContractItem: React.FC<{ title: string; progress: string; time?: string }> = ({ title, progress, time }) => (
    <div className="flex justify-between items-center text-lg text-zinc-300 border-b border-zinc-700 py-1.5 last:border-b-0">
        <span className="uppercase">{title}</span>
        <div className="flex items-center space-x-4">
            {time && <span className="text-zinc-500 text-sm">{time}</span>}
            <span className="font-bold text-white">{progress}</span>
        </div>
    </div>
);

interface LeftSidebarProps {
  onViewChange: (view: 'lobby' | 'loadout' | 'store' | 'battlepass') => void;
}

const LeftSidebar: React.FC<LeftSidebarProps> = ({ onViewChange }) => {
    return (
        <div className="flex flex-col space-y-6 h-full text-white">
            {/* Event Card */}
            <div className="bg-black/40 backdrop-blur-md rounded-md overflow-hidden border border-zinc-700/50">
                <div className="relative">
                    <img src="https://picsum.photos/seed/halloween/400/200" alt="Halloween event" className="w-full h-auto object-cover" />
                    <span className="absolute top-2 right-2 bg-blue-600 text-white text-xs font-bold uppercase px-2 py-1 rounded-sm">FREE</span>
                </div>
                <div className="p-3">
                    <p className="text-xl font-semibold uppercase tracking-wider">Halloween Festival</p>
                </div>
                <div className="flex justify-center pb-3 space-x-1.5">
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                    <span className="w-2 h-2 bg-white/50 rounded-full"></span>
                    <span className="w-2 h-2 bg-white/50 rounded-full"></span>
                </div>
            </div>

            {/* Battle Pass */}
            <button 
                onClick={() => onViewChange('battlepass')} 
                className="bg-black/40 backdrop-blur-md p-3 rounded-md border border-zinc-700/50 text-left w-full hover:border-yellow-400 focus:border-yellow-500 focus:outline-none transition-colors duration-300 group"
            >
                <div className="flex justify-between items-baseline mb-2">
                    <h3 className="text-2xl font-bold uppercase tracking-wider group-hover:text-yellow-400 transition-colors">Battle Pass</h3>
                    <div className="flex items-center space-x-2">
                        <span className="text-zinc-400">LV.</span>
                        <span className="text-4xl font-bold text-yellow-400">2</span>
                    </div>
                </div>
                <div className="w-full bg-zinc-700/50 rounded-full h-2.5">
                    <div className="bg-yellow-400 h-2.5 rounded-full" style={{ width: '35%' }}></div>
                </div>
                <p className="text-right text-sm text-zinc-400 mt-1">436/13,000 XP</p>
            </button>
            
            {/* Contracts */}
            <div className="bg-black/40 backdrop-blur-md p-3 rounded-md border border-zinc-700/50">
                <h3 className="text-2xl font-bold uppercase tracking-wider mb-2">Contracts</h3>
                <div className="space-y-1">
                    <ContractItem title="Secure the Vault" progress="0/1" time="8:31:59" />
                    <ContractItem title="Swift Blade" progress="0/1,500" />
                    <ContractItem title="Extinguish Flames" progress="0/1" />
                </div>
            </div>

             {/* Party Invite */}
            <div className="flex-grow flex items-end">
                <div className="flex items-center space-x-3">
                    <button className="w-14 h-14 bg-red-600/80 hover:bg-red-500 transition-colors flex items-center justify-center rounded-sm">
                        <PlusIcon className="w-8 h-8"/>
                    </button>
                    <span className="text-xl font-semibold uppercase">Invite to Party</span>
                </div>
            </div>
        </div>
    );
};

export default LeftSidebar;
