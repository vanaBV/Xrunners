
import React from 'react';

const maps = [
    { name: 'Skybreak Stadium', imgSrc: 'https://picsum.photos/seed/map1/600/400' },
    { name: 'Monaco Grand Circuit', imgSrc: 'https://picsum.photos/seed/map2/600/400' },
    { name: 'Seoul Downtown', imgSrc: 'https://picsum.photos/seed/map3/600/400' },
];

const QuestionMarkIcon: React.FC<{className?: string}> = ({className}) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v2h-2v-2zm0 4h2v6h-2v-6z"/>
    </svg>
);


const MapCard: React.FC<{ name: string; imgSrc: string; onSelect: () => void }> = ({ name, imgSrc, onSelect }) => {
    return (
        <button 
            onClick={onSelect}
            className="relative w-full h-48 bg-cover bg-center rounded-sm overflow-hidden group border-2 border-transparent hover:border-red-500 transition-all duration-300 transform hover:scale-105"
            style={{ backgroundImage: `url(${imgSrc})` }}
        >
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-300"></div>
            <div className="relative h-full flex items-end justify-start p-4">
                <h3 className="text-4xl font-bold uppercase tracking-wider text-white">{name}</h3>
            </div>
        </button>
    );
};

const RandomMapCard: React.FC<{ onSelect: () => void }> = ({ onSelect }) => {
     return (
        <button 
            onClick={onSelect}
            className="relative w-full h-48 bg-zinc-800 rounded-sm overflow-hidden group border-2 border-transparent hover:border-yellow-400 transition-all duration-300 transform hover:scale-105"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 opacity-80"></div>
            <div className="relative h-full flex flex-col items-center justify-center p-4">
                <QuestionMarkIcon className="w-16 h-16 text-yellow-400 mb-2"/>
                <h3 className="text-4xl font-bold uppercase tracking-wider text-white">Random Map</h3>
            </div>
        </button>
    );
};

const LeagueMapSelectModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
        <div className="w-full max-w-4xl bg-black/50 border-2 border-zinc-700 rounded-lg p-8 shadow-2xl shadow-red-500/20 animate-slide-up">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-6xl font-black uppercase tracking-widest text-white">Choose Your Arena</h2>
                 <button onClick={onClose} className="text-4xl text-zinc-400 hover:text-white transition-colors">&times;</button>
            </div>
            <div className="grid grid-cols-2 gap-6">
                {maps.map(map => (
                    <MapCard key={map.name} {...map} onSelect={onClose} />
                ))}
                <RandomMapCard onSelect={onClose} />
            </div>
        </div>
         <style>{`
            @keyframes fade-in {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes slide-up {
                from { transform: translateY(20px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
            .animate-slide-up { animation: slide-up 0.4s ease-out forwards; }
        `}</style>
    </div>
  );
};

export default LeagueMapSelectModal;
