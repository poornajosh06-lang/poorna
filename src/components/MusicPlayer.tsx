import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'Cyberpunk City Drive', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Neon Lights', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Synthwave Sunset', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => {
           // Ignore autoplay restrictions
           setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev === 0 ? TRACKS.length - 1 : prev - 1));
    setIsPlaying(true);
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="w-full flex items-center justify-between gap-10 py-4 h-full">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={handleEnded}
      />
      
      <div className="flex items-center gap-4 min-w-[250px]">
        <div className="w-[60px] h-[60px] bg-gradient-to-tr from-[#00f3ff] to-[#ff00ff] rounded shrink-0"></div>
        <div>
          <div className="font-bold text-base">{currentTrack.title}</div>
          <div className="neon-text-blue text-xs pt-1">Neural Network</div>
        </div>
      </div>
      
      <div className="flex items-center gap-6 shrink-0">
        <button onClick={handlePrev} className="px-4 py-2 border border-[#00f3ff] text-[#00f3ff] font-bold rounded cursor-pointer transition-all hover:bg-[#00f3ff] hover:text-black hover:shadow-[0_0_15px_#00f3ff]">
          &lt;&lt;
        </button>
        <button 
          onClick={handlePlayPause} 
          className="px-5 py-2 border border-[#00f3ff] text-[#00f3ff] font-bold rounded cursor-pointer transition-all hover:bg-[#00f3ff] hover:text-black hover:shadow-[0_0_15px_#00f3ff] text-xl"
        >
          {isPlaying ? '||' : '>'}
        </button>
        <button onClick={handleNext} className="px-4 py-2 border border-[#00f3ff] text-[#00f3ff] font-bold rounded cursor-pointer transition-all hover:bg-[#00f3ff] hover:text-black hover:shadow-[0_0_15px_#00f3ff]">
          &gt;&gt;
        </button>
      </div>

      <div className="flex-grow h-1 bg-[#333] relative ml-4 hidden md:block">
        <div className="h-full bg-[#00f3ff] shadow-[0_0_8px_#00f3ff] w-[45%]"></div>
        <div className="flex justify-between text-[10px] text-[#666] mt-2 font-mono">
          <span>01:42</span>
          <span>03:55</span>
        </div>
      </div>
      
      <div className="w-[100px] flex gap-2 flex-col shrink-0 pl-5 border-l border-[#333] ml-4 hidden sm:flex">
        <div className="text-[10px] text-[#666] uppercase flex justify-between">
          <span>Volume</span>
          <button onClick={() => setIsMuted(!isMuted)} className="hover:text-white">
            {isMuted || volume === 0 ? 'MUTE' : 'VOL'}
          </button>
        </div>
        <input 
          type="range" 
          min="0" max="1" step="0.01" 
          value={isMuted ? 0 : volume}
          onChange={(e) => {
            setVolume(parseFloat(e.target.value));
            if (isMuted) setIsMuted(false);
          }}
          className="w-full h-1 bg-[#333] appearance-none cursor-pointer accent-[#fff]"
        />
      </div>
    </div>
  );
}
