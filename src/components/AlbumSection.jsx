import SongCard from './SongCard';

const AlbumSection = ({ title, items }) => {
  return (
    <div className="mb-8 px-6">
      <div className="flex items-end justify-between mb-4">
        <h2 className="text-white text-2xl font-bold hover:underline cursor-pointer tracking-tight">{title}</h2>
        <span className="text-neutral-400 text-sm font-bold hover:underline cursor-pointer uppercase tracking-wider">Show all</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {items.map((item, index) => (
          <SongCard
            key={index}
            title={item.title}
            artist={item.artist}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
};

export default AlbumSection;
