
import React, { useState } from 'react';
import Header from './components/Header';
import LeftSidebar from './components/LeftSidebar';
import RightSidebar from './components/RightSidebar';
import CenterCharacter from './components/CenterCharacter';
import LoadoutScreen from './components/LoadoutScreen';
import LeagueMapSelectModal from './components/LeagueMapSelectModal';
import StoreScreen from './components/StoreScreen';
import BattlePassScreen from './components/BattlePassScreen';

const App: React.FC = () => {
  const [view, setView] = useState<'lobby' | 'loadout' | 'store' | 'battlepass'>('lobby');
  const [isLeagueModalOpen, setIsLeagueModalOpen] = useState(false);

  if (view === 'loadout') {
    return <LoadoutScreen onExit={() => setView('lobby')} />;
  }

  if (view === 'store') {
    return <StoreScreen onExit={() => setView('lobby')} />;
  }

  if (view === 'battlepass') {
    return <BattlePassScreen onExit={() => setView('lobby')} />;
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black text-white font-teko">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-red-600/80 via-red-800/90 to-black"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/carbon-fibre-v2.png')" }}
        ></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent"></div>
      </div>
      
      {/* Main UI Layout */}
      <div className="relative z-10 flex flex-col w-full h-full">
        <Header />
        <main className="flex-grow flex items-end justify-between px-4 md:px-8 lg:px-12 pb-4">
          <div className="w-1/4 hidden md:block">
            <LeftSidebar onViewChange={setView} />
          </div>
          <div className="flex-grow flex justify-center items-end h-full">
            <CenterCharacter />
          </div>
          <div className="w-1/4 flex justify-end">
            <RightSidebar onViewChange={setView} onLeagueClick={() => setIsLeagueModalOpen(true)} />
          </div>
        </main>
      </div>

      {/* Diagonal overlay element for style */}
      <div 
        className="absolute top-0 right-0 bottom-0 left-1/2 bg-black/20 transform -skew-x-12 z-0"
        style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 100%, 0% 100%)' }}
      ></div>

      {isLeagueModalOpen && <LeagueMapSelectModal onClose={() => setIsLeagueModalOpen(false)} />}
    </div>
  );
};

export default App;
