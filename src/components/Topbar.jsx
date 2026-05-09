import { ChevronLeft, ChevronRight, Bell, User } from 'lucide-react';

const Topbar = () => {
  return (
    <div className="sticky top-0 z-10 bg-[#121212]/90 backdrop-blur-md px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button className="bg-black/40 rounded-full p-1 hover:bg-black/60 transition-colors cursor-not-allowed">
          <ChevronLeft size={24} className="text-white/60" />
        </button>
        <button className="bg-black/40 rounded-full p-1 hover:bg-black/60 transition-colors cursor-not-allowed hidden md:block">
          <ChevronRight size={24} className="text-white/60" />
        </button>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="text-neutral-400 hover:text-white text-sm font-bold tracking-wider transition-colors">
          PREMIUM
        </button>
        <button className="text-neutral-400 hover:text-white text-sm font-bold tracking-wider transition-colors hidden md:block">
          SUPPORT
        </button>
        <button className="text-neutral-400 hover:text-white text-sm font-bold tracking-wider transition-colors hidden md:block border-r border-neutral-700 pr-4 mr-2">
          DOWNLOAD
        </button>
        
        <button className="bg-black/40 rounded-full p-2 hover:bg-black/60 transition-colors">
          <Bell size={20} className="text-white" />
        </button>
        <button className="bg-black/40 rounded-full p-2 hover:bg-black/60 transition-colors">
          <User size={20} className="text-white" />
        </button>
      </div>
    </div>
  );
};

export default Topbar;
