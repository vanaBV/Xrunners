
import React, { useState } from 'react';

// Fix: Moved icon components to the top of the file to prevent "used before its declaration" errors.
// Placeholder Icons
const TargetIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>;
const TurretIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12L2 12M22 12L20 12M12 4L12 2M12 22L12 20M8 12L16 12M12 8L12 16M4 4L2 2M22 2L20 4M2 22L4 20M20 22L22 20M9 17L15 17L12 21Z"/></svg>;
const HealingBeamIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5V19M5 12H19M10 3L12 5L14 3M10 21L12 19L14 21M3 10L5 12L3 14M21 10L19 12L21 14"/></svg>;
const RifleIcon = () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.34,9.32,12.25,1.23a2.5,2.5,0,0,0-3.54,0L3.66,6.28a2.5,2.5,0,0,0,0,3.54l5.4,5.4L2.2,22.09a1,1,0,0,0,1.42,1.42L10.48,16.65l5.4,5.4a2.5,2.5,0,0,0,3.54,0l5-5A2.5,2.5,0,0,0,20.34,9.32ZM13,11.59,10.41,9,14,5.41,16.59,8Z"/></svg>;
const MineIcon = () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/><path d="M12 6a1 1 0 0 0-1 1v4a1 1 0 0 0 2 0V7a1 1 0 0 0-1-1z"/><path d="M11 14h2v2h-2z"/></svg>;
const ZiplineIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3.5 3.5L20.5 20.5M12 3V7M12 17V21M7 12H3M21 12H17M10 14A2 2 0 1 1 14 10 2 2 0 0 1 10 14Z"/></svg>;
const DefibIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 3L4 14H11L9 21L18 10H11L13 3Z"/></svg>;
const JumpPadIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 14C4 11.2386 6.23858 9 9 9H15C17.7614 9 20 11.2386 20 14V15H4V14Z"/><path d="M8 19L12 15L16 19"/></svg>;
const GrenadeIcon = () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 3.54 2.5 6.44 5.8 6.92V18H9v2h2v2h2v-2h2v-2h-2v-2.08A7 7 0 0 0 19 9a7 7 0 0 0-7-7zm0 2a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zM11 0h2v3h-2z"/></svg>;
const SonarGrenadeIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/><path d="M18.36 5.64a9 9 0 1 0-12.72 0"/><path d="M16.24 7.76a5 5 0 1 0-8.48 0"/></svg>;

const initialItem = {
  category: 'ABILITY / MEDIUM',
  name: 'RECON SENSES',
  description: 'A sensory enhancement that makes opponents visible through structures for a limited time. Weakens as distance increases.',
};

const abilities = [
  { ...initialItem, icon: <TargetIcon /> },
  { category: 'ABILITY / MEDIUM', name: 'GUARDIAN TURRET', description: 'Deploy a turret that automatically tracks and fires at nearby enemies.', icon: <TurretIcon /> },
];

const items = {
  specialization: [
    { name: 'HEALING BEAM', category: 'SPECIALIZATION', description: 'Fires a beam that heals teammates.', icon: <HealingBeamIcon /> },
  ],
  weapon: [
    { name: 'AKM', category: 'WEAPON', description: 'A versatile assault rifle with a high rate of fire.', icon: <RifleIcon /> },
  ],
  gadgets: [
    { name: 'EXPLOSIVE MINE', category: 'GADGET', description: 'A proximity mine that explodes when enemies are near.', icon: <MineIcon /> },
    { name: 'ZIPLINE', category: 'GADGET', description: 'Creates a zipline for rapid traversal.', icon: <ZiplineIcon /> },
    { name: 'DEFIBRILLATOR', category: 'GADGET', description: 'Revives downed teammates to half health.', icon: <DefibIcon /> },
  ],
  reserve: [
    { name: 'FCAR', category: 'WEAPON', description: 'A powerful and accurate assault rifle.', icon: <RifleIcon /> },
    { name: 'JUMP PAD', category: 'GADGET', description: 'A deployable pad that launches players into the air.', icon: <JumpPadIcon /> },
    { name: '600 GRENADE', category: 'GRENADE', description: 'A standard fragmentation grenade.', icon: <GrenadeIcon /> },
    { name: 'SONAR GRENADE', category: 'GRENADE', description: 'Reveals enemies in a radius upon detonation.', icon: <SonarGrenadeIcon /> },
  ],
};


const LoadoutScreen: React.FC<{ onExit: () => void }> = ({ onExit }) => {
    const [hoveredItem, setHoveredItem] = useState<any>(initialItem);
    const [selectedAbility, setSelectedAbility] = useState(abilities[0]);

    const handleMouseEnter = (item: any) => {
        setHoveredItem(item);
    };

    return (
        <div className="relative w-screen h-screen bg-gradient-to-br from-[#4a5568] to-[#2d3748] text-white font-teko select-none overflow-hidden">
            <div className="absolute inset-0 bg-black/20"></div>

            {/* Header Nav */}
            <header className="absolute top-6 left-6 flex items-center space-x-2 z-20">
                <NavButton active>Loadout</NavButton>
                <NavButton newTag>Style</NavButton>
                <NavButton newTag>Emotes</NavButton>
                <NavButton>Sprays</NavButton>
            </header>

            {/* Character */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <img
                    src="https://i.ibb.co/6H6hYy1/the-finals-medium.png"
                    alt="Loadout Character"
                    className="object-contain h-[90vh] drop-shadow-[0_20px_30px_rgba(0,0,0,0.4)]"
                />
            </div>

            {/* Item Info Panel */}
            <aside className="absolute top-24 right-16 w-96 z-10">
                <div className="bg-black/20 inline-block px-2 py-0.5 rounded-sm mb-2">
                    <p className="text-xl tracking-widest text-gray-300">{hoveredItem.category}</p>
                </div>
                <h1 className="text-7xl font-bold uppercase tracking-wider">{hoveredItem.name}</h1>
                <p className="text-2xl text-gray-300 leading-tight mt-2">{hoveredItem.description}</p>
            </aside>

             {/* Central Ability Selection */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-4 space-x-4 flex z-10">
                {abilities.map(ability => (
                    <div key={ability.name} className="flex flex-col items-center">
                        <button 
                            onMouseEnter={() => handleMouseEnter(ability)} 
                            onClick={() => setSelectedAbility(ability)}
                            className={`w-40 h-40 bg-black/50 border-2 p-4 flex items-center justify-center transition-all duration-200
                                        ${selectedAbility.name === ability.name ? 'border-yellow-400 scale-105' : 'border-gray-500 hover:border-white'}`}>
                           <div className="w-24 h-24">{ability.icon}</div>
                        </button>
                        <span className="mt-2 text-2xl font-semibold uppercase">{ability.name}</span>
                        {selectedAbility.name === ability.name && (
                             <button className="mt-3 bg-yellow-400 text-black px-8 py-1 text-xl font-bold uppercase">Overview</button>
                        )}
                    </div>
                ))}
            </div>


            {/* Bottom Item Bar */}
            <footer className="absolute bottom-16 left-0 right-0 px-16 z-10">
                <div className="flex justify-center space-x-8">
                    {Object.entries(items).map(([category, itemList]) => (
                        <div key={category}>
                            <h2 className="text-xl uppercase text-gray-400 tracking-widest mb-2">{category}</h2>
                            <div className="flex space-x-2">
                                {itemList.map(item => (
                                    <ItemCard key={item.name} item={item} onMouseEnter={handleMouseEnter} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </footer>


            {/* Footer Controls */}
            <div className="absolute bottom-4 left-6 flex items-center space-x-8 z-20 text-xl uppercase text-gray-300">
                <button onClick={onExit} className="hover:text-white">
                    <span className="bg-black/50 px-2 py-0.5 mr-2 rounded-sm">ESC</span>
                    Close
                </button>
                 <div className="hover:text-white">
                    <span className="bg-black/50 px-2 py-0.5 mr-2 rounded-sm">H</span>
                    Toggle UI
                </div>
            </div>

        </div>
    );
};


const NavButton: React.FC<{ children: React.ReactNode, active?: boolean, newTag?: boolean }> = ({ children, active, newTag }) => (
    <button className={`relative px-4 py-1 text-2xl font-semibold uppercase tracking-widest transition-colors duration-200 ${active ? 'bg-white text-black' : 'bg-black/40 text-white hover:bg-white/80 hover:text-black'}`}>
        {children}
        {newTag && <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-xs font-bold px-1.5 rounded-sm">NEW!</span>}
    </button>
);


const ItemCard: React.FC<{ item: any, onMouseEnter: (item: any) => void }> = ({ item, onMouseEnter }) => (
    <button 
        onMouseEnter={() => onMouseEnter(item)} 
        className="w-24 h-24 bg-black/50 border border-gray-600 hover:border-white transition-colors duration-200 group flex flex-col items-center justify-between p-2"
    >
        <div className="flex-grow flex items-center justify-center w-12 h-12 text-gray-400 group-hover:text-white transition-colors duration-200">
            {item.icon}
        </div>
        <span className="text-lg uppercase font-semibold">{item.name}</span>
    </button>
);

export default LoadoutScreen;
