
import React from 'react';

const NavItem: React.FC<{ children: React.ReactNode, special?: boolean, as?: 'button', onClick?: () => void }> = ({ children, special, as, onClick }) => {
    const className = `
        text-6xl font-bold uppercase tracking-widest text-right transition-all duration-300
        text-white hover:text-red-500 hover:translate-x-[-10px]
        ${special ? 'text-yellow-400 hover:text-yellow-300' : ''}
    `;

    if (as === 'button') {
        return (
            <button onClick={onClick} className={className}>
                {children}
            </button>
        );
    }

    return (
        <a href="#" className={className}>
            {children}
        </a>
    );
};


const RightSidebar: React.FC<{ 
    onViewChange: (view: 'lobby' | 'loadout' | 'store' | 'battlepass') => void;
    onLeagueClick: () => void; 
}> = ({ onViewChange, onLeagueClick }) => {
    return (
        <div className="flex flex-col h-full items-end justify-between text-white text-right">
            
            {/* Top Section - Empty for now */}
            <div></div>


            {/* Main Navigation */}
            <nav className="flex flex-col items-end space-y-2">
                <NavItem as="button" onClick={() => onViewChange('loadout')}>
                    Loadout
                </NavItem>
                <NavItem as="button" onClick={() => onViewChange('store')}>
                    Store
                </NavItem>
                <NavItem as="button" onClick={() => onViewChange('battlepass')}>
                    Battle Pass
                </NavItem>
                <NavItem as="button" onClick={onLeagueClick}>
                    League
                </NavItem>
            </nav>

            {/* Play Button */}
            <button className="w-full text-center py-4
                               bg-red-600 border-2 border-red-400
                               text-8xl font-black uppercase tracking-widest text-white
                               hover:bg-red-500 hover:border-red-300 hover:scale-105
                               transform transition-all duration-300
                               shadow-[0_0_20px_rgba(239,68,68,0.7)]">
                Play
            </button>
        </div>
    );
};

export default RightSidebar;
