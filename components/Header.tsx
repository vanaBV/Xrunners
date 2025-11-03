import React from 'react';
import { XRunnersLogo, DiamondIcon, CoinIcon, FriendsIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="relative z-20 flex justify-between items-center w-full px-4 md:px-8 lg:px-12 py-3 bg-black/30 backdrop-blur-sm">
      <div className="flex items-center space-x-4">
        <XRunnersLogo className="h-8 w-auto text-red-500" />
        <h1 className="text-4xl font-bold tracking-widest text-white uppercase">
          XRUNNERS
        </h1>
      </div>

      <div className="flex items-center space-x-4 md:space-x-6 text-lg">
        <div className="flex items-center space-x-2 bg-zinc-800/50 px-3 py-1 rounded-sm">
          <DiamondIcon className="h-5 w-5 text-cyan-400" />
          <span className="font-semibold">430/10,000</span>
        </div>
        <div className="flex items-center space-x-2 bg-zinc-800/50 px-3 py-1 rounded-sm">
          <CoinIcon className="h-5 w-5 text-yellow-400" />
          <span className="font-semibold">10,000</span>
        </div>
        <div className="flex items-center space-x-3 bg-zinc-800/50 pl-3 pr-2 py-1 rounded-sm">
          <div className="flex items-center space-x-1">
            <span className="bg-red-600 text-white rounded-sm px-2 py-0.5 text-sm font-bold">3</span>
            <span className="font-bold text-xl uppercase">EngagingCat</span>
          </div>
          <button className="p-1.5 bg-zinc-700/50 rounded-sm hover:bg-zinc-600 transition-colors">
            <FriendsIcon className="h-5 w-5 text-white" />
          </button>
        </div>
        <div className="hidden lg:flex items-center space-x-3">
            <div className="w-40 h-14 bg-blue-500/80 rounded-sm flex items-center justify-center p-2 backdrop-blur-sm relative overflow-hidden">
                <img src="https://picsum.photos/seed/discord/160/56" alt="Discord promo" className="absolute inset-0 w-full h-full object-cover opacity-30"/>
                <div className="relative z-10 text-center">
                    <p className="text-lg font-bold leading-tight">DISCORD</p>
                    <p className="text-sm leading-tight">Join Now</p>
                </div>
            </div>
            <div className="flex space-x-1">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                <span className="w-2 h-2 rounded-full bg-white/50"></span>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;