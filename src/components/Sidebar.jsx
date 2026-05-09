import { Home, Search, Library, PlusSquare, Heart } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="w-64 bg-black h-full flex-col hidden md:flex">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8 cursor-pointer">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-black rounded-full" />
          </div>
          <span className="text-white text-xl font-bold tracking-tight">Spotify</span>
        </div>

        <div className="space-y-4 mb-8">
          <a href="#" className="flex items-center gap-4 text-white hover:text-white transition-colors">
            <Home size={24} />
            <span className="font-semibold">Home</span>
          </a>
          <a href="#" className="flex items-center gap-4 text-neutral-400 hover:text-white transition-colors">
            <Search size={24} />
            <span className="font-semibold">Search</span>
          </a>
          <a href="#" className="flex items-center gap-4 text-neutral-400 hover:text-white transition-colors">
            <Library size={24} />
            <span className="font-semibold">Your Library</span>
          </a>
        </div>

        <div className="space-y-4">
          <a href="#" className="flex items-center gap-4 text-neutral-400 hover:text-white transition-colors">
            <div className="bg-neutral-400 p-1 rounded-sm text-black group-hover:bg-white transition-colors">
              <PlusSquare size={20} className="text-black" />
            </div>
            <span className="font-semibold">Create Playlist</span>
          </a>
          <a href="#" className="flex items-center gap-4 text-neutral-400 hover:text-white transition-colors">
            <div className="bg-gradient-to-br from-indigo-600 to-blue-300 p-1 rounded-sm text-white">
              <Heart size={20} fill="currentColor" />
            </div>
            <span className="font-semibold">Liked Songs</span>
          </a>
        </div>
      </div>
      
      <div className="mt-auto p-6 border-t border-neutral-800">
        <div className="flex items-center gap-3 cursor-pointer group">
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" 
            alt="Profile" 
            className="w-10 h-10 rounded-full object-cover"
          />
          <span className="text-neutral-400 group-hover:text-white font-semibold transition-colors">Jane Doe</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
