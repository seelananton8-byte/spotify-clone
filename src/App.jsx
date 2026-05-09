import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Player from './components/Player';
import AlbumSection from './components/AlbumSection';
import SongCard from './components/SongCard';

const dummyData = {
  recent: [
    { title: "Liked Songs", image: "https://misc.scdn.co/liked-songs/liked-songs-300.png", type: "compact" },
    { title: "Discover Weekly", image: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5f92b?auto=format&fit=crop&w=300&q=80", type: "compact" },
    { title: "Daily Mix 1", image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=300&q=80", type: "compact" },
    { title: "Release Radar", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80", type: "compact" },
    { title: "Lo-Fi Beats", image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=300&q=80", type: "compact" },
    { title: "Top Hits", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=300&q=80", type: "compact" }
  ],
  madeForYou: [
    { title: "Daily Mix 1", artist: "M83, MGMT, Empire of the Sun", image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=300&q=80" },
    { title: "Daily Mix 2", artist: "Daft Punk, Justice, Kavinsky", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80" },
    { title: "Daily Mix 3", artist: "Tame Impala, Mac DeMarco", image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=300&q=80" },
    { title: "Daily Mix 4", artist: "The Weeknd, Post Malone", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=300&q=80" },
    { title: "Daily Mix 5", artist: "Kendrick Lamar, J. Cole", image: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5f92b?auto=format&fit=crop&w=300&q=80" }
  ],
  recentlyPlayed: [
    { title: "Starboy", artist: "The Weeknd", image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=300&q=80" },
    { title: "Currents", artist: "Tame Impala", image: "https://images.unsplash.com/photo-1525362081669-2b476bb628c3?auto=format&fit=crop&w=300&q=80" },
    { title: "Random Access Memories", artist: "Daft Punk", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80" },
    { title: "Hurry Up, We're Dreaming", artist: "M83", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=300&q=80" },
    { title: "Oracular Spectacular", artist: "MGMT", image: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5f92b?auto=format&fit=crop&w=300&q=80" }
  ]
};

function App() {
  return (
    <div className="h-screen flex flex-col bg-black text-white overflow-hidden font-sans">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 bg-gradient-to-b from-[#1f1f1f] to-[#121212] overflow-y-auto relative rounded-md m-2 ml-0 sm:ml-2">
          <Topbar />
          
          <div className="pb-8">
            <div className="px-6 pt-6 pb-8">
              <h1 className="text-3xl font-bold text-white mb-6 tracking-tight">Good evening</h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {dummyData.recent.map((item, i) => (
                  <SongCard key={i} title={item.title} image={item.image} type="compact" />
                ))}
              </div>
            </div>

            <AlbumSection title="Made For You" items={dummyData.madeForYou} />
            <AlbumSection title="Recently Played" items={dummyData.recentlyPlayed} />
          </div>
        </main>
      </div>

      <Player />
    </div>
  );
}

export default App;
