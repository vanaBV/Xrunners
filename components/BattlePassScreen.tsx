
import React from 'react';
import { DiamondIcon, CoinIcon } from './icons';

// Mock Data
const tiers = Array.from({ length: 50 }, (_, i) => ({
  level: i + 1,
  premium: {
    name: i % 5 === 0 ? 'Epic Skin' : (i % 3 === 0 ? 'Rare Charm' : 'Weapon XP'),
    img: `https://picsum.photos/seed/bp_p_${i}/100/100`,
    isCurrency: i % 10 === 9,
    currencyType: 'diamond' as 'diamond' | 'coin',
    amount: 100,
  },
  free: i % 4 === 3 ? {
    name: 'Coin Pack',
    img: `https://picsum.photos/seed/bp_f_${i}/100/100`,
    isCurrency: true,
    currencyType: 'coin' as 'diamond' | 'coin',
    amount: 500,
  } : null,
}));

const currentLevel = 12;

const BattlePassScreen: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  return (
    <div className="relative w-screen h-screen bg-gradient-to-tr from-red-900 via-zinc-900 to-black text-white font-teko select-none overflow-hidden flex flex-col">
        {/* Background pattern */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-5"
          style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/hexellence.png')" }}
        ></div>

        {/* Header */}
        <header className="relative z-20 flex justify-between items-center px-8 py-4 border-b-2 border-zinc-800/50">
            <div>
                <h1 className="text-6xl font-bold tracking-widest uppercase">Battle Pass</h1>
                <p className="text-2xl text-zinc-400">Season 3: Inferno</p>
            </div>
            <div className="flex items-center space-x-6">
                 <div className="text-right">
                    <p className="text-xl text-zinc-400">Current Level</p>
                    <p className="text-5xl font-bold text-yellow-400">{currentLevel}</p>
                 </div>
                 <button className="bg-yellow-400 text-black text-2xl font-bold uppercase px-8 py-3 rounded-sm hover:bg-yellow-300 transform hover:scale-105 transition-all">
                    Upgrade to Premium
                 </button>
            </div>
        </header>

        {/* Tier Track */}
        <main className="flex-grow overflow-hidden flex flex-col p-8">
            <h2 className="text-3xl uppercase font-semibold mb-4">Season Progress</h2>
            <div className="w-full flex-grow overflow-x-auto overflow-y-hidden">
                <div className="inline-flex items-center h-full pb-8 space-x-2">
                    {tiers.map(tier => (
                        <TierNode key={tier.level} tier={tier} />
                    ))}
                </div>
            </div>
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

const TierNode: React.FC<{ tier: typeof tiers[0] }> = ({ tier }) => {
    const isUnlocked = tier.level <= currentLevel;
    const isCurrent = tier.level === currentLevel;

    return (
        <div className="relative h-full flex flex-col items-center justify-end w-48">
            {/* Connecting Line */}
            <div className="absolute top-[35%] left-1/2 w-full h-1 bg-zinc-700"></div>
            
            {/* Premium Reward */}
            <RewardCard reward={tier.premium} isPremium isUnlocked={isUnlocked} isCurrent={isCurrent} />

            {/* Free Reward */}
            <div className="h-20 flex items-center">
                {tier.free && <RewardCard reward={tier.free} isUnlocked={isUnlocked} isCurrent={isCurrent} />}
            </div>

            {/* Level Marker */}
            <div className={`relative w-8 h-8 flex items-center justify-center rounded-sm text-lg font-bold
                ${isCurrent ? 'bg-yellow-400 text-black scale-125' : (isUnlocked ? 'bg-zinc-500' : 'bg-zinc-800 text-zinc-500')}
            `}>
                <div className="absolute bottom-full mb-1 w-0.5 h-4 bg-zinc-700"></div>
                {tier.level}
            </div>
        </div>
    );
};

const RewardCard: React.FC<{
    reward: NonNullable<typeof tiers[0]['premium']>;
    isPremium?: boolean;
    isUnlocked: boolean;
    isCurrent: boolean;
}> = ({ reward, isPremium, isUnlocked, isCurrent }) => {
    const baseBorder = isCurrent ? 'border-yellow-400' : (isUnlocked ? 'border-cyan-500' : 'border-zinc-700');
    const premiumGlow = isPremium && isUnlocked ? 'shadow-[0_0_15px_rgba(45,212,191,0.6)]' : '';

    return (
        <div className={`relative w-40 bg-black/40 border-2 ${baseBorder} ${premiumGlow} rounded-md p-2 text-center transition-all duration-300 ${isCurrent ? 'scale-105' : ''}`}>
            {isPremium && <span className="absolute top-1 left-1 bg-purple-500 text-xs px-1.5 rounded-sm font-bold">PREMIUM</span>}
            <div className={`w-full aspect-square flex items-center justify-center rounded-sm bg-zinc-800/50 mb-2 ${isUnlocked ? '' : 'opacity-40'}`}>
                {reward.isCurrency ? (
                    <div className="flex flex-col items-center">
                        {reward.currencyType === 'diamond' ? 
                            <DiamondIcon className="w-12 h-12 text-cyan-400" /> : 
                            <CoinIcon className="w-12 h-12 text-yellow-400" />}
                        <span className="text-2xl font-bold mt-1">{reward.amount}</span>
                    </div>
                ) : (
                    <img src={reward.img} alt={reward.name} className="w-24 h-24 object-cover" />
                )}
            </div>
            <p className={`text-xl uppercase font-semibold leading-tight ${isUnlocked ? 'text-white' : 'text-zinc-500'}`}>{reward.name}</p>
        </div>
    );
}

export default BattlePassScreen;
