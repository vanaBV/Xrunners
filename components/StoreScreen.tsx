
import React from 'react';
import { DiamondIcon, CoinIcon } from './icons';

const StoreScreen: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  return (
    <div className="relative w-screen h-screen bg-gradient-to-br from-indigo-900 via-zinc-900 to-black text-white font-teko select-none overflow-hidden">
        {/* Background pattern */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/subtle-prism.png')" }}
        ></div>

        {/* Header */}
        <header className="absolute top-0 left-0 right-0 z-20 flex justify-between items-center px-8 py-4">
            <div className="flex items-center space-x-4">
                <h1 className="text-6xl font-bold tracking-widest uppercase">Store</h1>
                <nav className="flex items-center space-x-2 mt-2">
                    <StoreNavButton active>Featured</StoreNavButton>
                    <StoreNavButton>Bundles</StoreNavButton>
                    <StoreNavButton>Skins</StoreNavButton>
                </nav>
            </div>
            <div className="flex items-center space-x-4">
                 <div className="flex items-center space-x-2 bg-zinc-800/50 px-3 py-1 rounded-sm text-lg">
                    <DiamondIcon className="h-5 w-5 text-cyan-400" />
                    <span className="font-semibold">430</span>
                </div>
                <div className="flex items-center space-x-2 bg-zinc-800/50 px-3 py-1 rounded-sm text-lg">
                    <CoinIcon className="h-5 w-5 text-yellow-400" />
                    <span className="font-semibold">10,000</span>
                </div>
            </div>
        </header>

        {/* Main Content */}
        <main className="w-full h-full flex pt-24 pb-16 px-8">
            {/* Featured Item */}
            <section className="w-2/3 h-full pr-8 flex flex-col justify-center">
                <div className="relative w-full h-full bg-black/30 rounded-md overflow-hidden flex items-center">
                    <img src="https://picsum.photos/seed/weapon1/1000/800" alt="Featured Weapon Skin" className="absolute inset-0 w-full h-full object-cover opacity-40" />
                    <div className="w-1/2 h-full"></div>
                    <div className="relative z-10 w-1/2 p-8">
                        <span className="bg-red-600 px-3 py-1 text-lg font-bold uppercase rounded-sm">Limited Time</span>
                        <h2 className="text-8xl font-black uppercase my-4 tracking-wider">Void Eater</h2>
                        <p className="text-2xl text-zinc-300 mb-6">Consume the light with this otherworldly skin for the Phantom rifle. Includes custom animations and sound effects.</p>
                        <div className="flex items-center space-x-4 mb-8">
                            <div className="flex items-center space-x-2">
                                <DiamondIcon className="h-8 w-8 text-cyan-400" />
                                <span className="text-5xl font-bold">2,450</span>
                            </div>
                            <span className="text-2xl text-zinc-500 line-through">3,000</span>
                        </div>
                        <button className="w-full text-center py-4 bg-cyan-500 border-2 border-cyan-300 text-4xl font-bold uppercase tracking-widest text-black hover:bg-cyan-400 hover:scale-105 transform transition-all duration-300 shadow-[0_0_20px_rgba(45,212,191,0.7)]">
                            Purchase
                        </button>
                        <p className="text-center mt-3 text-zinc-400">Refreshes in: 2D 14H 32M</p>
                    </div>
                </div>
            </section>

            {/* Other Items */}
            <aside className="w-1/3 h-full flex flex-col">
                <h3 className="text-4xl font-bold uppercase tracking-wider pb-2 border-b-2 border-zinc-700 mb-4">Daily Deals</h3>
                <div className="flex-grow space-y-4 overflow-y-auto pr-2">
                    <StoreItemCard name="Cyber Ninja" type="Outfit" price="1,800" imgSrc="https://picsum.photos/seed/skin1/400/200" />
                    <StoreItemCard name="Glitch Pop" type="Charm" price="500" imgSrc="https://picsum.photos/seed/charm1/400/200" />
                    <StoreItemCard name="Magma Flow" type="AKM Skin" price="1,200" imgSrc="https://picsum.photos/seed/skin2/400/200" />
                    <StoreItemCard name="Hologram Dance" type="Emote" price="800" imgSrc="https://picsum.photos/seed/emote1/400/200" />
                </div>
            </aside>
        </main>
        
        {/* Footer */}
        <footer className="absolute bottom-4 left-6 z-20">
            <button onClick={onExit} className="text-xl uppercase text-gray-300 hover:text-white">
                <span className="bg-black/50 px-2 py-0.5 mr-2 rounded-sm">ESC</span>
                Close
            </button>
        </footer>
    </div>
  );
};

const StoreNavButton: React.FC<{ children: React.ReactNode; active?: boolean }> = ({ children, active }) => (
    <button className={`relative px-4 py-1 text-2xl font-semibold uppercase tracking-widest transition-colors duration-200 ${active ? 'text-cyan-400' : 'text-zinc-500 hover:text-white'}`}>
        {children}
        {active && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400"></div>}
    </button>
);

const StoreItemCard: React.FC<{ name: string; type: string; price: string; imgSrc: string }> = ({ name, type, price, imgSrc }) => (
    <button className="w-full h-28 bg-black/30 rounded-md flex items-center overflow-hidden border border-zinc-800 hover:border-cyan-500 transition-colors group">
        <div className="w-1/3 h-full bg-cover bg-center" style={{ backgroundImage: `url(${imgSrc})` }}></div>
        <div className="flex-grow p-4 text-left">
            <p className="text-lg text-zinc-400 uppercase">{type}</p>
            <h4 className="text-3xl font-bold uppercase tracking-wider">{name}</h4>
        </div>
        <div className="pr-6 flex items-center space-x-2">
            <DiamondIcon className="h-6 w-6 text-cyan-400" />
            <span className="text-3xl font-semibold">{price}</span>
        </div>
    </button>
);

export default StoreScreen;
