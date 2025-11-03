
import React from 'react';
import { VolumeIcon, MicIcon } from './icons';

const CenterCharacter: React.FC = () => {
    return (
        <div className="relative flex flex-col items-center justify-end h-full w-full select-none">
            {/* Player Name Tag */}
            <div className="absolute top-[10%] flex flex-col items-center space-y-1">
                <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold tracking-wider uppercase">EngagingCat</span>
                    <VolumeIcon className="w-5 h-5 text-white" />
                </div>
                <div className="flex items-center space-x-2 text-zinc-400">
                    <MicIcon className="w-4 h-4"/>
                    <div className="w-2 h-2 rounded-full bg-zinc-400"></div>
                    <div className="w-2 h-2 rounded-full bg-zinc-600"></div>
                </div>
            </div>

            {/* Character Image */}
            <div className="relative w-full h-full flex items-end justify-center">
                 <img
                    src="https://i.ibb.co/6N802rW/character.png"
                    alt="XRunner Character"
                    className="object-contain object-bottom h-[95%] max-w-none drop-shadow-[0_20px_30px_rgba(255,0,0,0.4)]"
                />
            </div>


            {/* Customize Button */}
            <div className="absolute bottom-4">
                <button className="bg-yellow-400 text-black text-2xl font-bold uppercase px-16 py-3 rounded-sm
                                   hover:bg-yellow-300 transform hover:scale-105 transition-all shadow-lg shadow-yellow-400/20">
                    Customize
                </button>
            </div>
        </div>
    );
};

export default CenterCharacter;
