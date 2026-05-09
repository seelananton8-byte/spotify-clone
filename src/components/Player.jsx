import { Play, SkipBack, SkipForward, Repeat, Shuffle, Volume2, MonitorSpeaker, Mic2, LayoutList } from 'lucide-react';

const Player = () => {
  return (
    <div className="h-[90px] bg-[#181818] border-t border-[#282828] px-4 flex items-center justify-between z-50 relative">
      {/* Current Song Info */}
      <div className="flex items-center gap-4 w-[30%] min-w-[180px]">
        <img 
          src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=100&q=80" 
          alt="Current Song" 
          className="w-14 h-14 rounded shadow-sm object-cover hidden sm:block"
        />
        <div>
          <h4 className="text-white text-sm font-semibold hover:underline cursor-pointer">Midnight City</h4>
          <p className="text-neutral-400 text-xs hover:underline cursor-pointer">M83</p>
        </div>
        <button className="text-neutral-400 hover:text-white transition-colors ml-4 hidden md:block">
          <svg role="img" height="16" width="16" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
            <path d="M1.69 2A4.582 4.582 0 0 1 8 2.023 4.583 4.583 0 0 1 11.88.817h.002a4.618 4.618 0 0 1 3.782 3.65v.003a4.543 4.543 0 0 1-1.011 3.84L9.35 14.629a1.765 1.765 0 0 1-2.093.464 1.762 1.762 0 0 1-1.15-1.33l-5.34-6.04a4.543 4.543 0 0 1-1.01-3.84 4.62 4.62 0 0 1 1.933-1.883z"></path>
          </svg>
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center max-w-[40%] w-full gap-2">
        <div className="flex items-center gap-6">
          <button className="text-neutral-400 hover:text-white transition-colors hidden sm:block">
            <Shuffle size={16} />
          </button>
          <button className="text-neutral-400 hover:text-white transition-colors">
            <SkipBack size={20} fill="currentColor" />
          </button>
          <button className="bg-white rounded-full p-2 hover:scale-105 transition-transform flex items-center justify-center shadow-lg">
            <Play size={20} className="text-black ml-0.5" fill="currentColor" />
          </button>
          <button className="text-neutral-400 hover:text-white transition-colors">
            <SkipForward size={20} fill="currentColor" />
          </button>
          <button className="text-neutral-400 hover:text-white transition-colors hidden sm:block">
            <Repeat size={16} />
          </button>
        </div>
        
        <div className="flex items-center gap-2 w-full max-w-md hidden md:flex">
          <span className="text-xs text-neutral-400">1:23</span>
          <div className="h-1 bg-neutral-600 rounded-full flex-1 group cursor-pointer flex items-center">
            <div className="h-full bg-white rounded-full w-1/3 group-hover:bg-[#1db954] transition-colors flex justify-end items-center relative">
               <div className="w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 absolute -right-1.5 shadow" />
            </div>
          </div>
          <span className="text-xs text-neutral-400">4:03</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center justify-end gap-3 w-[30%] min-w-[180px] hidden md:flex text-neutral-400">
        <button className="hover:text-white transition-colors"><Mic2 size={16} /></button>
        <button className="hover:text-white transition-colors"><LayoutList size={16} /></button>
        <button className="hover:text-white transition-colors"><MonitorSpeaker size={16} /></button>
        <div className="flex items-center gap-2 w-24 group cursor-pointer">
          <button className="hover:text-white transition-colors"><Volume2 size={16} /></button>
          <div className="h-1 bg-neutral-600 rounded-full flex-1 flex items-center">
            <div className="h-full bg-white rounded-full w-2/3 group-hover:bg-[#1db954] transition-colors relative">
               <div className="w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 absolute -right-1.5 top-1/2 -translate-y-1/2 shadow" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;
