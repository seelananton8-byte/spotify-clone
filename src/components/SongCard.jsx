import { Play } from 'lucide-react';

const SongCard = ({ title, artist, image, type = "card" }) => {
  if (type === "compact") {
    return (
      <div className="flex items-center gap-4 bg-white/5 hover:bg-white/10 transition-all rounded-md overflow-hidden cursor-pointer group">
        <img src={image} alt={title} className="w-16 h-16 object-cover shadow-[0_8px_24px_rgba(0,0,0,0.5)]" />
        <span className="font-bold text-white truncate pr-4">{title}</span>
        <div className="ml-auto mr-4 opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md">
          <button className="bg-[#1db954] rounded-full p-3 flex items-center justify-center hover:scale-105 hover:bg-[#1ed760] transition-all shadow-xl">
            <Play size={20} className="text-black ml-1" fill="currentColor" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#181818] hover:bg-[#282828] transition-all p-4 rounded-md cursor-pointer group flex flex-col gap-4">
      <div className="relative w-full aspect-square shadow-[0_8px_24px_rgba(0,0,0,0.5)] rounded-md overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute bottom-2 right-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-in-out drop-shadow-md z-10">
          <button className="bg-[#1db954] rounded-full p-3 flex items-center justify-center hover:scale-105 hover:bg-[#1ed760] transition-all shadow-xl">
            <Play size={20} className="text-black ml-1" fill="currentColor" />
          </button>
        </div>
      </div>
      <div>
        <h3 className="text-white font-bold truncate mb-1">{title}</h3>
        <p className="text-neutral-400 text-sm line-clamp-2">{artist}</p>
      </div>
    </div>
  );
};

export default SongCard;
